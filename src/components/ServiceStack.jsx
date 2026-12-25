import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import Art from "./Art";
import Icon from "./icons";
import { Words, useSmoothScroll } from "./motion";
import { groups, servicesIn } from "../data/services";

function Panel({ group, index }) {
  const ref = useRef(null);
  // Each panel sticks, then eases back a little while the next one covers it.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const arriving = useSmoothScroll(ref, ["start end", "start 0.1"]);
  const artY = useTransform(arriving, [0, 1], [170, 0]);
  return (
    <div className="stack-slot" ref={ref} style={{ "--n": index }}>
      <motion.article className={`stack-panel tone-${group.tone}`} data-scroll style={{ scale }}>
        <div className="stack-copy">
          <Words as="h3" text={group.title} />
          <p>{group.summary}</p>
          <ul className="chips">
            {servicesIn(group.id).map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}<Icon name="arrow" size={16} /></Link></li>
            ))}
          </ul>
        </div>
        <motion.div className="stack-art" data-scroll style={{ y: artY }}><Art name={group.art} /></motion.div>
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
