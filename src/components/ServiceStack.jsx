import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Art from "./Art";
import Icon from "./icons";
import { Words } from "./motion";
import { groups, servicesIn } from "../data/services";

function Panel({ group, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // Each panel sticks, then eases back a little while the next one covers it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  return (
    <div className="stack-slot" ref={ref} style={{ "--n": index }}>
      <motion.article className={`stack-panel tone-${group.tone}`} style={reduce ? undefined : { scale }}>
        <div className="stack-copy">
          <Words as="h3" text={group.title} />
          <p>{group.summary}</p>
          <ul className="chips">
            {servicesIn(group.id).map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}<Icon name="arrow" size={16} /></Link></li>
            ))}
          </ul>
        </div>
        <Art name={group.art} />
      </motion.article>
    </div>
  );
}

export default function ServiceStack() {
  return (
    <div className="stack">
      {groups.filter((g) => g.id !== "exchange").map((group, i) => <Panel key={group.id} group={group} index={i} />)}
    </div>
  );
}
