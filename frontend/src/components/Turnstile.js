"use client";

import { useEffect, useRef } from "react";

const SCRIPT_ID = "cloudflare-turnstile-script";

export default function Turnstile({ onVerify, onExpire, onError, resetKey = 0 }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const callbacksRef = useRef({ onVerify, onExpire, onError });

  useEffect(() => {
    callbacksRef.current = { onVerify, onExpire, onError };
  }, [onError, onExpire, onVerify]);

  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    if (!siteKey) {
      callbacksRef.current.onError?.("CAPTCHA is not configured.");
      return undefined;
    }

    const render = () => {
      if (!containerRef.current || !window.turnstile || widgetIdRef.current !== null) return;

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        callback: (token) => callbacksRef.current.onVerify?.(token),
        "expired-callback": () => callbacksRef.current.onExpire?.(),
        "error-callback": () => callbacksRef.current.onError?.("CAPTCHA could not be loaded. Please try again."),
      });
    };

    const existingScript = document.getElementById(SCRIPT_ID);
    if (window.turnstile) {
      render();
    } else if (existingScript) {
      existingScript.addEventListener("load", render);
    } else {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = render;
      script.onerror = () => callbacksRef.current.onError?.("CAPTCHA could not be loaded. Please try again.");
      document.head.appendChild(script);
    }

    return () => {
      existingScript?.removeEventListener("load", render);
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!resetKey || widgetIdRef.current === null || !window.turnstile) return;

    window.turnstile.reset(widgetIdRef.current);
    callbacksRef.current.onExpire?.();
  }, [resetKey]);

  return <div ref={containerRef} aria-label="Security verification" />;
}
