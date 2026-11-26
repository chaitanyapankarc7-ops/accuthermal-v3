"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Customers from "../components/Customers";
import "./home-readability.css";

const heroImages = [
  {
    src: "/assets/images/hero-wide/ftbll12-breaker-plate-cleaning-wide.png",
    alt: "FTBLL12 fluidized temperature bath cleaning a breaker plate",
  },
  {
    src: "/assets/images/hero-wide/ftbll12-filter-cleaning-labeled-wide.png",
    alt: "FTBLL12 fluidized temperature bath cleaning a filter",
  },
  {
    src: "/assets/images/hero-wide/ftbll12-filter-cleaning-wide.png",
    alt: "FTBLL12 fluidized temperature bath cleaning a filter element",
  },
  {
    src: "/assets/images/hero-wide/nitinol-shape-setting-production-wide.png",
    alt: "Nitinol shape setting on an FTBLL12 fluidized temperature bath",
  },
  {
    src: "/assets/images/hero-wide/nitinol-shape-setting-square-wide.png",
    alt: "Nitinol square component after shape setting",
  },
];

export default function Home() {
  const [progressWidth, setProgressWidth] = useState("0%");
  const [bubbles, setBubbles] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);

  // Scroll progress handler
  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) {
        setProgressWidth(`${(window.scrollY / h) * 100}%`);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver reveals
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((x) => io.observe(x));

    return () => {
      elements.forEach((x) => io.unobserve(x));
    };
  }, []);

  // Generate fluidization bubbles
  useEffect(() => {
    const generatedBubbles = Array.from({ length: 65 }).map((_, i) => ({
      id: i,
      left: `${4 + Math.random() * 92}%`,
      delay: `${-Math.random() * 5}s`,
      duration: `${2.2 + Math.random() * 4}s`,
      size: `${3 + Math.random() * 7}px`,
    }));
    setBubbles(generatedBubbles);
  }, []);

  // Hero slideshow timer. A timeout per slide lets the fade finish and makes
  // the progress line restart cleanly.
  useEffect(() => {
    if (
      isGalleryPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setTimeout(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearTimeout(timer);
  }, [currentImageIndex, isGalleryPaused]);

  const goToImage = (idx) => {
    setCurrentImageIndex((idx + heroImages.length) % heroImages.length);
  };

  const goToPreviousImage = () => goToImage(currentImageIndex - 1);
  const goToNextImage = () => goToImage(currentImageIndex + 1);

  // Card 3D tilt handler
  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 2.5}deg) rotateY(${x * 2.5}deg) translateY(-5px)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <main className="home-page">
      <div className="progress" style={{ width: progressWidth }}></div>

      <header className="hero">
        <div className="wrap hero-inner">
          <div>
            <h1>
              <span className="word">
                <i>Better by</i>
              </span>
              <br />
              <span className="word">
                <i style={{ animationDelay: ".08s" }}>
                  <span className="half-color-text">degree.</span>
                </i>
              </span>
            </h1>
            <p>
              Precision thermal systems for demanding industrial processes.
            </p>
            <div className="buttons">
              <a className="btn primary" href="#systems">
                Explore Systems →
              </a>
              <a className="btn" href="/form">
                Talk to an Engineer
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div
              className={`hero-panel${isGalleryPaused ? " is-paused" : ""}`}
              onMouseEnter={() => setIsGalleryPaused(true)}
              onMouseLeave={() => setIsGalleryPaused(false)}
              onFocus={() => setIsGalleryPaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsGalleryPaused(false);
                }
              }}
            >
              <div className="hero-panel-stage">
                {heroImages.map((image, idx) => (
                  <div
                    key={image.src}
                    aria-hidden={currentImageIndex !== idx}
                    className={`hero-panel-slide${currentImageIndex === idx ? " is-active" : ""}`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      decoding="async"
                      className="hero-panel-img"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  className="hero-panel-control hero-panel-control-prev"
                  aria-label="Show previous hero image"
                  onClick={goToPreviousImage}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m15 5-7 7 7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="hero-panel-control hero-panel-control-next"
                  aria-label="Show next hero image"
                  onClick={goToNextImage}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m9 5 7 7-7 7" />
                  </svg>
                </button>
              </div>
              <span className="hero-panel-mark hero-panel-mark-tl" aria-hidden="true" />
              <span className="hero-panel-mark hero-panel-mark-tr" aria-hidden="true" />
              <span className="hero-panel-mark hero-panel-mark-bl" aria-hidden="true" />
              <span className="hero-panel-mark hero-panel-mark-br" aria-hidden="true" />
              <span
                key={currentImageIndex}
                className="hero-panel-progress"
                aria-hidden="true"
              />
              <div className="hero-panel-indicators" aria-label="Hero image slides">
                {heroImages.map((image, idx) => (
                  <button
                    key={image.src}
                    type="button"
                    className={`hero-panel-indicator${currentImageIndex === idx ? " is-active" : ""}`}
                    aria-label={`Show hero image ${idx + 1}`}
                    aria-current={currentImageIndex === idx ? "true" : undefined}
                    onClick={() => goToImage(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>

      </header>

      <div className="signal" style={{ display: "none" }}></div>

      <section className="intro" id="about" style={{ display: "none" }}>

        <div className="wrap">
          <div className="intro-grid reveal">
            <div>
              <div className="eyebrow mono">Accurate Thermal Systems</div>
              <h2>Built around temperature stability, uniformity and application performance.</h2>
            </div>
            <div className="intro-copy">
              Accurate Thermal Systems manufactures fluidized temperature baths and dry block
              calibrators, while supporting thermal cleaning, heat treatment, temperature
              calibration, testing and reactor-heating applications. The experience is designed
              around the engineer&apos;s task: understand the process, evaluate the system and reach
              technical information quickly.
            </div>
          </div>
          <div className="facts reveal">
            <div className="fact">
              <b>40+ years</b>
              <span>Combined engineering experience</span>
            </div>
            <div className="fact">
              <b>−100°C to 1200°C</b>
              <span>Custom application capability</span>
            </div>
            <div className="fact">
              <b>USA</b>
              <span>Designed and manufactured</span>
            </div>
          </div>
        </div>
      </section>

      <section className="systems" id="systems">

        <div className="wrap">
          <div className="section-top reveal">
            <div>
              <div className="eyebrow mono">Product systems</div>
              <h2>Equipment that earns its place in the process.</h2>
            </div>
            <p>
              Explore thermal systems engineered around temperature control, process performance and
              demanding industrial applications.
            </p>
          </div>

          {/* FLUIDIZED TEMPERATURE BATH */}
          <div className="system-story reveal">
            <div className="system-visual">
              <img
                src="/assets/images/products/fluidizedbath.png"
                alt="Accurate Thermal Systems Fluidized Temperature Bath"
                className="system-product-img"
                decoding="async"
              />
            </div>
            <div className="system-copy">
              <h3>Fluidized Temperature Baths</h3>
              <p>
                Accurate Thermal Systems manufactures a complete line of fluidized temperature baths with an operating range of -100 to 1100°C to meet a wide range of applications requiring a stable and uniform temperature environment.
              </p>
              <div className="specs">
                <div>
                  <b>Thermal Cleaning</b>
                  <small>Tooling & components</small>
                </div>
                <div>
                  <b>Calibration</b>
                  <small>Sensors & systems</small>
                </div>
                <div>
                  <b>Heat Treatment</b>
                  <small>Materials & devices</small>
                </div>
              </div>
              <div className="buttons">
                <Link className="btn primary" href="/products/fluidized-temperature-baths">
                  Explore FTB Models →
                </Link>
              </div>
            </div>
          </div>

          {/* THERMCAL 400 */}
          <div className="system-story thermcal-story reveal">
            <div className="system-copy thermcal-copy">
              <h3>Dry Block Temperature Calibrators</h3>
              <p>
                ThermCal dry block temperature calibrators offer high accuracy and stability for field or laboratory use at an economical cost and are used to calibrate all types of temperature sensors, switches, and thermometers.
              </p>
              <div className="specs">
                <div>
                  <b>Calibration</b>
                  <small>Temperature sensors</small>
                </div>
                <div>
                  <b>Laboratory</b>
                  <small>Controlled testing</small>
                </div>
                <div>
                  <b>Field Use</b>
                  <small>Portable calibration</small>
                </div>
              </div>
              <div className="buttons">
                <Link className="btn primary" href="/products/thermcal">
                  Explore ThermCal →
                </Link>
              </div>
            </div>
            <div className="system-visual thermcal-visual">
              <span className="thermcal-ring ring-one"></span>
              <span className="thermcal-ring ring-two"></span>
              <img
                src="/assets/images/products/ats-thermcal400.png"
                alt="Accurate Thermal Systems ThermCal 400 Dry Block Temperature Calibrator"
                className="thermcal-product-img"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <Customers />

      <section className="industries" id="industries">
        <div className="wrap">
          <div className="section-top reveal">
            <div>
              <div className="eyebrow mono">Applications</div>
              <h2>Start with the process, not the product number.</h2>
            </div>
          </div>
          <div className="industry-grid reveal">
            {[
              {
                title: "Tool & Parts Cleaning",
                img: "/assets/images/tools/Tool%20%26%20Parts%20Cleaning.jpg",
                desc: "Accurate Thermal Systems Fluidized Temperature Baths offer fast and labor-efficient removal of all organic-based material from tooling and hardware.",
                link: "/applications/thermal-cleaning",
              },
              {
                title: "Nitinol Shape Setting",
                img: "/assets/images/tools/heat-treatment-225x225.png",
                desc: "Unmatched thermal performance and safety for medical device shape setting, heat treatment, and annealing of devices and components.",
                link: "/applications/nitinol-shape-setting",
              },
              {
                title: "Reactor Heating",
                img: "/assets/images/tools/reactor-heating-225x225.png",
                desc: "Heating of laboratory and industrial reactors in both corporate and academic settings for research and development, process, and analysis work.",
                link: "/applications/reactor-heating",
              },
              {
                title: "Temperature Calibration",
                img: "/assets/images/tools/calobrationp-225x225.png",
                desc: "We offer a choice of temperature sources for calibrating temperature sensors, thermometers, indicators, systems, and probes.",
                link: "/applications/temperature-calibration",
              },
            ].map((ind, i) => (
              <article key={i} className="industry">
                <div className="industry-img">
                  <img src={ind.img} alt={ind.title} loading="lazy" decoding="async" />
                </div>
                <h3>{ind.title}</h3>
                <p>{ind.desc}</p>
                <Link href={ind.link} className="industry-link">
                  LEARN MORE <span>&#8594;</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="resources" id="resources">
        <div className="wrap">
          <div className="section-top reveal">
            <div>
              <div className="eyebrow mono">Technical resources</div>
              <h2>Information should be easy to reach.</h2>
            </div>
            <p>
              Technical buyers should be able to move from an application to a model, then to
              documentation, support and an engineering conversation without hunting through the site.
            </p>
          </div>
          <div className="resource-list reveal">
            {[
              {
                title: "Fluidized Bath Product Information",
                href: "/products/fluidized-temperature-baths/",
              },
              {
                title: "Dry Block Calibrator Information",
                href: "/products/thermcal/",
              },
              {
                title: "Instruction Manuals & Technical Files",
                href: "/resources/documentation/",
              },
              {
                title: "Parts, Media & Accessories",
                href: "/products/media-accessories/",
              },
            ].map((res, i) => (
              <div
                key={i}
                className="resource"
                role={res.href ? "link" : undefined}
                tabIndex={res.href ? 0 : undefined}
                onClick={() => res.href && (window.location.href = res.href)}
                onKeyDown={(event) => {
                  if (res.href && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    window.location.href = res.href;
                  }
                }}
              >
                <b>{res.title}</b>
                <span>→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" id="contact">
        <div className="wrap cta-grid reveal">
          <h2>
            Need a thermal system built around <span>your application?</span>
          </h2>
          <a className="btn primary" href="/form">
            Talk to an Engineer →
          </a>
        </div>
      </section>

      
    </main>
  );
}
