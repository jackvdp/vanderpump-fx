import { useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Icon from "./icons";
import RateChart from "./RateChart";
import { ease, spring } from "./motion";

const tabs = [
  { mode: "spot", name: "Now", product: "Spot trade", href: "/services/spot-trades/", text: "Book today’s rate and pay straight away. The simplest way to settle an invoice that’s due." },
  { mode: "fixed", name: "On a set date", product: "Fixed forward", href: "/services/forward-contracts/", text: "Agree today’s rate and pay on one date, up to a year ahead. If the market drops, your rate doesn’t. If it climbs, you still pay what you agreed." },
  { mode: "window", name: "A bit at a time", product: "Window forward", href: "/services/forward-contracts/", text: "Book a bulk amount at today’s rate, then use it in stages as you need to send or receive." },
  { mode: "order", name: "At my rate", product: "Market order", href: "/services/market-orders/", text: "Set a target and a stop loss. We act if the market reaches either one, so you don’t have to watch it." },
  { mode: "option", name: "I’d like a choice", product: "Currency option", href: "/services/currency-options/", text: "Protect a rate without having to use it. If the market does better, take the better rate. A premium may apply." },
];

export default function RateTabs() {
  const [active, setActive] = useState(0);
  const id = useId();
  const tab = tabs[active];
  const track = useRef(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  // The track is only taller than the chart where CSS pins it, so its height
  // tells us whether scrolling is in charge.
  const isPinned = () => track.current && track.current.offsetHeight > track.current.firstElementChild.offsetHeight + 100;

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (isPinned()) setActive(Math.min(tabs.length - 1, Math.max(0, Math.floor(p * tabs.length))));
  });

  const choose = (i) => {
    if (!isPinned()) return setActive(i);
    const top = track.current.getBoundingClientRect().top + window.scrollY;
    const length = track.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (length * (i + 0.5)) / tabs.length, behavior: "smooth" });
  };
  const onKeyDown = (e) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + tabs.length) % tabs.length;
    choose(next);
    document.getElementById(`${id}-tab-${next}`)?.focus({ preventScroll: true });
  };
  return (
    <div className="rate-scroll" ref={track}>
    <div className="rate-tabs">
      <div className="rate-list" role="tablist" aria-label="When do you want to exchange?" onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button key={t.mode} type="button" role="tab" id={`${id}-tab-${i}`} aria-selected={i === active} aria-controls={`${id}-panel`} tabIndex={i === active ? 0 : -1} onClick={() => choose(i)}>
            {i === active && <motion.span layoutId={`${id}-pill`} className="rate-pill" style={{ borderRadius: 20 }} transition={spring} />}
            <span>{t.name}</span>
          </button>
        ))}
      </div>
      <div className="rate-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <RateChart mode={tab.mode} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab.mode} className="rate-copy" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25, ease }}>
            <h3>{tab.product}</h3>
            <p>{tab.text}</p>
            <Link className="text-link" href={tab.href}>More about {tab.product.toLowerCase()}s <Icon name="arrow" size={16} /></Link>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="fine">For illustration only. This isn’t market data or a forecast.</p>
    </div>
    </div>
  );
}
