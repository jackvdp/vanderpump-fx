/* eslint-disable @next/next/no-img-element */
import clients from "../data/sections/clients.json";
import { motion, useScroll, useTransform } from "motion/react";
import { useLoops } from "./motion";

export default function LogoStrip() {
  const { paused } = useLoops();
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 1100], [0, -320]);
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.id}>
          <a href={`https://www.${c.url}`} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
            <img src={c.logo} alt={hidden ? "" : c.name} className={`client-${c.url.split(".")[0]}`} loading="lazy" />
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="logos" aria-label="Clients">
      <p className="wrap">Trusted by businesses that move money every day</p>
      <div className={`marquee ${paused ? "is-paused" : ""}`}>
        <motion.div data-scroll style={{ x }}>
          <div className="marquee-track">{row(false)}{row(true)}</div>
        </motion.div>
      </div>
    </section>
  );
}
