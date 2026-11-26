import "./globals.css";
import "./site-responsive.css";
import "./products/product-typography.css";
import "../components/ProductAssistant.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductAssistant from "../components/ProductAssistant";

export const metadata = {
  title: "Accurate Thermal Systems | Precision Thermal Engineering",
  description:
    "Precision thermal systems for calibration, thermal cleaning, heat treatment, reactor heating, research and industrial applications.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {/* Preload above-the-fold fonts */}
        <link
          rel="preload"
          href="/assets/fonts/dm-sans-var-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        <link
          rel="preload"
          href="/assets/fonts/manrope-var-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        <link
          rel="preload"
          href="/assets/fonts/ibm-plex-mono-500-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        <Navbar />
        {children}
        <Footer />
        <ProductAssistant />
      </body>
    </html>
  );
}

