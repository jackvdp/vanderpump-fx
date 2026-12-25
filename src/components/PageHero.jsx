import { useRef } from "react";
import { motion, useTransform } from "motion/react";
import { Words, useSmoothScroll } from "./motion";

export default function PageHero({ tone = "blue", title, lead, label, children, art }) {
  const ref = useRef(null);
  // On the way out the words sink, the picture lifts and the block draws in.
  const leaving = useSmoothScroll(ref, ["start start", "end start"]);
  const scale = useTransform(leaving, [0, 1], [1, 0.9]);
  const copyY = useTransform(leaving, [0, 1], [0, 70]);
  const artY = useTransform(leaving, [0, 1], [0, -70]);
  return (
    <section className="inset" ref={ref}>
      <motion.div className={`page-hero tone-${tone} ${art ? "has-art" : ""}`} data-scroll style={{ scale }}>
        <motion.div className="page-hero-copy" data-scroll style={{ y: copyY }}>
          {label && <p className="label rise" style={{ "--i": 0 }}>{label}</p>}
          <Words as="h1" text={title} onLoad />
          <p className="lead rise" style={{ "--i": 3 }}>{lead}</p>
          {children && <div className="actions rise" style={{ "--i": 4 }}>{children}</div>}
        </motion.div>
        {art && (
          <motion.div data-scroll style={{ y: artY }}>
            <div className="page-hero-art rise" style={{ "--i": 3 }}>{art}</div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
