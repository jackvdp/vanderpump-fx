import localFont from "next/font/local";
import { useRouter } from "next/router";
import { MotionConfig } from "motion/react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { LoopProvider } from "../components/motion";
import "../styles/base.css";
import "../styles/layout.css";
import "../styles/sections.css";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2",
  weight: "200 900",
  style: "normal",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  display: "swap",
});

export default function App({ Component, pageProps }) {
  const { asPath } = useRouter();
  return (
    <MotionConfig reducedMotion="user">
      <LoopProvider>
        <div className={`site ${sans.className}`}>
          <a className="skip" href="#main">Skip to content</a>
          <Header />
          {/* The key replays the page's opening animation on every navigation. */}
          <main id="main" key={asPath.split(/[?#]/)[0]} className="page-in">
            <Component {...pageProps} />
          </main>
          <Footer />
        </div>
      </LoopProvider>
    </MotionConfig>
  );
}
