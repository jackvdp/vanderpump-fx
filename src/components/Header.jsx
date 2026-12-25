/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Button from "./Button";
import Icon from "./icons";
import { ease } from "./motion";
import { groups, servicesIn } from "../data/services";
import { nav, OPEN_ACCOUNT } from "../data/site";

export default function Header() {
  const { asPath, events } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  const [open, setOpen] = useState(null); // "services", "mobile" or null
  const [away, setAway] = useState(false);
  const servicesButton = useRef(null);
  const { scrollY, scrollYProgress } = useScroll();

  // Slide out of the way when reading down, come back when scrolling up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - previous) > 4) setAway(y > previous && y > 240);
  });

  useEffect(() => {
    const close = () => setOpen(null);
    events.on("routeChangeStart", close);
    return () => events.off("routeChangeStart", close);
  }, [events]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      servicesButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.toggle("no-scroll", open === "mobile");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("no-scroll");
    };
  }, [open]);

  return (
    <>
    <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    <motion.header
      className="site-header"
      animate={{ y: away && !open ? "-110%" : "0%" }}
      transition={{ duration: 0.45, ease }}
      onMouseLeave={() => open === "services" && setOpen(null)}
      onFocus={() => setAway(false)}
      onBlur={(e) => open === "services" && !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && setOpen(null)}
    >
      <div className="wrap header-row">
        <Link href="/" className="logo"><img src="/img/logo.svg" alt="Vanderpump FX, home" width="152" height="53" /></Link>

        <nav className="nav" aria-label="Main">
          <button ref={servicesButton} type="button" className={`nav-link ${path.startsWith("/services") ? "is-current" : ""}`} aria-expanded={open === "services"} aria-controls="services-menu" onClick={() => setOpen(open === "services" ? null : "services")}>
            Services
            <motion.span animate={{ rotate: open === "services" ? 180 : 0 }}><Icon name="chevron" size={16} /></motion.span>
          </button>
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} className={`nav-link ${path === href ? "is-current" : ""}`} aria-current={path === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>

        <div className="header-cta"><Button href={OPEN_ACCOUNT}>Open an account</Button></div>
        <button type="button" className="burger" aria-expanded={open === "mobile"} aria-controls="mobile-menu" onClick={() => setOpen(open === "mobile" ? null : "mobile")}>
          <Icon name={open === "mobile" ? "close" : "menu"} size={24} />
          <span className="sr-only">{open === "mobile" ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <AnimatePresence>
        {open === "services" && (
          <motion.div id="services-menu" className="mega" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }}>
            <div className="wrap mega-grid">
              {groups.map((group, i) => (
                <motion.div key={group.id} className={`mega-col tone-${group.tone}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.05, ease }}>
                  <p>{group.name}</p>
                  <ul>
                    {servicesIn(group.id).map((s) => (
                      <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
            <div className="wrap"><Link className="text-link" href="/services/">See all services <Icon name="arrow" size={16} /></Link></div>
          </motion.div>
        )}
        {open === "mobile" && (
          <motion.div id="mobile-menu" className="mobile-menu" initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.35, ease }}>
            <nav aria-label="Mobile">
              {groups.map((group) => (
                <details key={group.id} name="mobile-services">
                  <summary>{group.name}<Icon name="chevron" /></summary>
                  <ul>
                    {servicesIn(group.id).map((s) => (
                      <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>
                    ))}
                  </ul>
                </details>
              ))}
              {nav.map(({ href, label }) => <Link key={href} href={href} className="mobile-link">{label}</Link>)}
            </nav>
            <Button href={OPEN_ACCOUNT}>Open an account</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}
