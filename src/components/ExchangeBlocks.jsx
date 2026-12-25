import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Icon from "./icons";
import { useLoops } from "./motion";

const blocks = {
  GBP: { symbol: "£", tone: "pink" },
  EUR: { symbol: "€", tone: "blue" },
  USD: { symbol: "$", tone: "ink" },
  JPY: { symbol: "¥", tone: "blush" },
  CHF: { symbol: "Fr", tone: "mist" },
};
const start = ["GBP", "EUR", "USD", "JPY", "CHF"];
// Pairs of slots that trade places, in turn. Slot 0 is the big one.
const swaps = [[0, 1], [2, 3], [0, 2], [1, 4], [0, 3], [2, 4]];

// Currencies as colour blocks that keep changing places: the exchange.
export default function ExchangeBlocks() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const { paused, toggle } = useLoops();
  const [state, setState] = useState({ order: start, turn: 0 });

  useEffect(() => {
    if (!inView || reduce || paused) return;
    const timer = setInterval(() => {
      setState(({ order, turn }) => {
        const [a, b] = swaps[turn % swaps.length];
        const next = [...order];
        [next[a], next[b]] = [next[b], next[a]];
        return { order: next, turn: turn + 1 };
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [inView, reduce, paused]);

  return (
    <div className="xblocks-wrap" ref={ref}>
      <div className="xblocks" aria-hidden="true">
        {start.map((code) => {
          const slot = state.order.indexOf(code);
          return (
            <motion.div
              key={code}
              layout
              className={`xblock tone-${blocks[code].tone} slot-${slot}`}
              style={{ borderRadius: 28, "--i": start.indexOf(code) }}
              transition={{ type: "spring", stiffness: 120, damping: 19 }}
            >
              <motion.span layout className="xsymbol">{blocks[code].symbol}</motion.span>
              <motion.span layout className="xcode">{code}</motion.span>
            </motion.div>
          );
        })}
      </div>
      <button type="button" className="loop-toggle" onClick={toggle} aria-pressed={paused}>
        <Icon name={paused ? "play" : "pause"} size={14} />
        <span className="sr-only">{paused ? "Play background motion" : "Pause background motion"}</span>
      </button>
    </div>
  );
}
