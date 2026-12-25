import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Button from "./Button";
import { Reveal, Words } from "./motion";
import { OPEN_ACCOUNT } from "../data/site";

// The pink block opens out to the full width of the page as it scrolls in.
export default function Cta({ title = "Let’s talk about your foreign exchange", text = "Tell us what you need to pay, receive or protect. A trader will come back to you with a plan and a rate." }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const blockA = useTransform(scrollYProgress, [0, 1], ["60%", "0%"]);
  const blockB = useTransform(scrollYProgress, [0, 1], ["-60%", "0%"]);
  return (
    <section className="inset cta-section" ref={ref}>
      <motion.div className="cta tone-pink" style={reduce ? undefined : { scale }}>
        <motion.i className="cta-block tone-blue" style={reduce ? undefined : { x: blockB }} aria-hidden="true" />
        <motion.i className="cta-block is-right tone-blush" style={reduce ? undefined : { x: blockA }} aria-hidden="true" />
        <div className="cta-copy">
          <Words text={title} />
          <Reveal as="p" className="lead">{text}</Reveal>
          <Reveal className="actions" delay={0.1}>
            <Button href="/contact/" variant="white">Get in touch</Button>
            <Button href={OPEN_ACCOUNT} variant="ink">Open an account</Button>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
