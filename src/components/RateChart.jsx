import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ease, spring } from "./motion";

// An illustration of how each product behaves, not market data.
const points = [[24, 236], [78, 206], [130, 242], [190, 190], [246, 214], [300, 140], [352, 186], [404, 256], [456, 222], [510, 296], [562, 250], [616, 306]];
const line = points.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const [px, py] = points[i - 1];
  const mid = (px + x) / 2;
  return `${d} C${mid} ${py} ${mid} ${y} ${x} ${y}`;
}, "");
const today = [190, 190];

const scenes = {
  spot: { dot: today, tag: "You trade here" },
  fixed: { dot: [510, 190], tag: "You pay at today’s rate" },
  window: { dot: [562, 190], tag: "Use it in stages" },
  order: { dot: [300, 140], tag: "Your target is hit" },
  option: { dot: [510, 208], tag: "Your protected rate" },
};

export default function RateChart({ mode = "spot" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const { dot, tag } = scenes[mode];
  const draw = { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, exit: { opacity: 0 } };
  const grow = { initial: { opacity: 0, scaleX: 0 }, animate: { opacity: 1, scaleX: 1 }, exit: { opacity: 0 } };

  return (
    <div className="rate" ref={ref}>
      <svg viewBox="0 0 640 380" role="img" aria-label={`Illustration of an exchange rate over time. ${tag}.`}>
        <line x1={today[0]} x2={today[0]} y1="60" y2="336" className="rate-today" />
        <text x={today[0]} y="364" textAnchor="middle" className="rate-axis">Today</text>
        <text x="616" y="364" textAnchor="end" className="rate-axis">Later</text>

        <AnimatePresence mode="wait">
          <motion.g key={mode} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {mode === "window" && (
              <motion.rect {...grow} transition={{ duration: 0.7, ease }} style={{ originX: 0 }} x="300" y="60" width="262" height="276" rx="18" className="rate-band" />
            )}
            {(mode === "fixed" || mode === "window") && (
              <motion.path {...draw} transition={{ duration: 0.8, ease }} d={`M190 190H${dot[0]}`} className="rate-lock" />
            )}
            {mode === "window" &&
              [330, 408, 486].map((x, i) => (
                <motion.circle key={x} cx={x} cy="190" r="9" className="rate-draw" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.35 + i * 0.14 }} />
              ))}
            {mode === "order" && (
              <>
                <motion.path {...draw} transition={{ duration: 0.7, ease }} d="M24 140H616" className="rate-target" />
                <motion.path {...draw} transition={{ duration: 0.7, delay: 0.15, ease }} d="M24 276H616" className="rate-stop" />
                <text x="616" y="128" textAnchor="end" className="rate-label">Your target</text>
                <text x="24" y="304" className="rate-label">Your stop loss</text>
              </>
            )}
            {mode === "option" && (
              <>
                <motion.rect {...grow} transition={{ duration: 0.7, ease }} style={{ originX: 0 }} x="190" y="60" width="426" height="148" rx="18" className="rate-band" />
                <motion.path {...draw} transition={{ duration: 0.8, ease }} d="M190 208H616" className="rate-lock" />
                <text x="600" y="92" textAnchor="end" className="rate-label">Free to use a better rate</text>
              </>
            )}
          </motion.g>
        </AnimatePresence>

        <motion.path d={line} className="rate-line" initial={{ pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 1.6, ease: "easeInOut" }} />
        <motion.g initial={false} animate={{ x: dot[0], y: dot[1] }} transition={{ type: "spring", stiffness: 110, damping: 15 }}>
          <circle r="24" className="rate-halo" />
          <circle r="11" className="rate-dot" />
        </motion.g>
      </svg>
      <motion.p key={mode} className="rate-tag" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>{tag}</motion.p>
    </div>
  );
}
