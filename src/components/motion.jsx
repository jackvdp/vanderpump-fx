import { createContext, useContext, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

export const ease = [0.2, 0.8, 0.2, 1];
export const spring = { type: "spring", stiffness: 170, damping: 24 };

// One switch pauses everything that loops (hero blocks, logo strip).
const LoopContext = createContext({ paused: false, toggle: () => {} });
export const useLoops = () => useContext(LoopContext);

export function LoopProvider({ children }) {
  const [paused, setPaused] = useState(false);
  return (
    <LoopContext.Provider value={{ paused, toggle: () => setPaused((p) => !p) }}>
      {children}
    </LoopContext.Provider>
  );
}

// Fade and rise the first time an element scrolls into view.
export function Reveal({ as = "div", delay = 0, y = 32, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.75, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Scroll position of `ref` between two points, lightly smoothed so blocks
// glide instead of tracking the wheel exactly. Anything it moves needs a
// `data-scroll` attribute: base.css uses that to hold it still for visitors
// who ask for reduced motion, and _document.js does when there is no script.
export function useSmoothScroll(ref, offset) {
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
}

// A colour block driven by the scroll: it travels up, grows and settles as it
// comes into view, and plays backwards on the way out. A higher `lag` starts
// further away, so blocks in a row arrive one after another. `from` slides it
// in from a side ("left" or "right").
export function Block({ as = "div", lag = 0, from, children, className = "", ...rest }) {
  const Tag = motion[as];
  const ref = useRef(null);
  const progress = useSmoothScroll(ref, ["start end", "start 0.62"]);
  const y = useTransform(progress, [0, 1], [90 + lag * 60, 0]);
  const x = useTransform(progress, [0, 1], [from === "left" ? -140 : from === "right" ? 140 : 0, 0]);
  const scale = useTransform(progress, [0, 1], [0.86, 1]);
  return (
    <Tag ref={ref} data-scroll className={className} style={{ x, y, scale }} {...rest}>
      {children}
    </Tag>
  );
}

function LitWord({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span data-scroll style={{ opacity }}>{children}</motion.span>;
}

// A large statement that fills in word by word as it is scrolled through.
export function ScrollText({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.65"] });
  const words = text.split(" ");
  return (
    <p className="statement" ref={ref}>
      {words.map((word, i) => (
        <span key={i}>
          <LitWord progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 2) / words.length)]}>{word}</LitWord>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

// Headline whose words rise into place. On load it is pure CSS, so the main
// heading never waits for JavaScript; lower on the page it waits for scroll.
export function Words({ as: Tag = "h2", text, onLoad = false, className = "", id }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const state = onLoad ? "is-loading" : inView ? "is-in" : "is-waiting";
  return (
    <Tag ref={ref} id={id} className={`words ${state} ${className}`}>
      {text.split(" ").map((word, i, all) => (
        <span key={i}>
          <span className="word">
            <span style={{ "--i": i }}>{word}</span>
          </span>
          {i < all.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

// Counts up once, the first time it is seen. The real number is in the HTML.
export function CountUp({ value, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const format = (n) =>
    n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease,
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = format(n);
      },
    });
    return () => {
      controls.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  return <span ref={ref}>{format(value)}</span>;
}
