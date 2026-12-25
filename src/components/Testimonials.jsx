import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "./icons";
import { ease } from "./motion";
import quotes from "../data/sections/testimonials.json";

const colours = ["#b9e4fb", "#ffd9ec", "#e4f3fd"];

export default function Testimonials() {
  const [[index, way], setIndex] = useState([0, 1]);
  const go = (step) => setIndex(([i]) => [(i + step + quotes.length) % quotes.length, step]);
  const quote = quotes[index];
  return (
    <motion.div className="quotes" initial={false} animate={{ backgroundColor: colours[index % colours.length] }} transition={{ duration: 0.6 }} role="group" aria-roledescription="carousel" aria-label="What clients say">
      <div className="quotes-body" aria-live="polite">
        <AnimatePresence mode="wait" initial={false} custom={way}>
          <motion.figure key={quote.id} custom={way} variants={{ enter: (d) => ({ opacity: 0, x: d * 90 }), show: { opacity: 1, x: 0 }, leave: (d) => ({ opacity: 0, x: d * -90 }) }} initial="enter" animate="show" exit="leave" transition={{ duration: 0.35, ease }}>
            <blockquote>{quote.quote}</blockquote>
            <figcaption><strong>{quote.name}</strong><span>{quote.role}</span></figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="quotes-nav">
        <button type="button" onClick={() => go(-1)} aria-label="Previous quote" className="is-back"><Icon name="arrow" /></button>
        <span>{index + 1} of {quotes.length}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next quote"><Icon name="arrow" /></button>
      </div>
    </motion.div>
  );
}
