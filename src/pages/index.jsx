import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import Button from "../components/Button";
import Cta from "../components/Cta";
import ExchangeBlocks from "../components/ExchangeBlocks";
import LogoStrip from "../components/LogoStrip";
import Meta from "../components/Meta";
import QuoteStarter from "../components/QuoteStarter";
import RateTabs from "../components/RateTabs";
import ServiceStack from "../components/ServiceStack";
import Testimonials from "../components/Testimonials";
import { Block, CountUp, Reveal, ScrollText, Words, useSmoothScroll } from "../components/motion";
import { OPEN_ACCOUNT } from "../data/site";
import team from "../../public/img/teamtrading.jpeg";

const numbers = [
  { value: 195, tone: "blue", text: "countries reached with international payments" },
  { value: 46, tone: "blush", text: "currencies supported" },
  { value: 2400, tone: "pink", text: "people and organisations who came back to trade again" },
];

const reasons = [
  ["Your own trader", "One person who knows your business, your payment dates and your number."],
  ["No deposit on forwards", "Fix a rate for later without tying up cash today."],
  ["Free payments", "We don’t charge you a fee to send."],
];

const steps = [
  ["Talk to us", "Tell us what you pay, who you pay and when.", "blue"],
  ["Open your account", "Apply online for a business or private account. We’ll guide you through the checks.", "blush"],
  ["Start exchanging", "Book online or by phone, with your trader a call away.", "pink"],
];

function TeamPhoto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.25, 1]);
  return (
    <div className="photo" ref={ref}>
      <motion.div className="photo-inner" data-scroll style={{ y, scale }}>
        <Image src={team} alt="Two colleagues going over a client’s plans at a laptop" fill sizes="(max-width: 900px) 100vw, 600px" />
      </motion.div>
      <motion.i data-cover className="photo-cover tone-pink" initial={{ scaleY: 1 }} whileInView={{ scaleY: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} />
    </div>
  );
}

export default function Home() {
  const hero = useRef(null);
  // Leaving the hero: the words sink into their block while the currencies
  // lift away and shrink.
  const leaving = useSmoothScroll(hero, ["start start", "end start"]);
  const copyY = useTransform(leaving, [0, 1], [0, 70]);
  const blocksY = useTransform(leaving, [0, 1], [0, -90]);
  const blocksScale = useTransform(leaving, [0, 1], [1, 0.84]);
  return (
    <>
      <Meta description="Currency exchange, international payments, multi-currency accounts and cards for businesses and private clients, with a dedicated trader in London." />

      <section className="inset hero-section">
        <div className="hero" ref={hero}>
          <div className="hero-copy tone-blue">
            <motion.div className="hero-words" data-scroll style={{ y: copyY }}>
              <Words as="h1" text="Exchange with confidence" onLoad />
              <p className="lead rise" style={{ "--i": 3 }}>Competitive rates, fast payments, currency accounts and cards. All with a dedicated trader who knows your business.</p>
              <div className="actions rise" style={{ "--i": 4 }}>
                <Button href={OPEN_ACCOUNT}>Open an account</Button>
                <Button href="/services/" variant="white">See our services</Button>
              </div>
            </motion.div>
          </div>
          <motion.div className="hero-blocks" data-scroll style={{ y: blocksY, scale: blocksScale }}><ExchangeBlocks /></motion.div>
        </div>
        <div className="rise" style={{ "--i": 6 }}><QuoteStarter /></div>
      </section>

      <LogoStrip />

      <section className="wrap section">
        <div className="section-head">
          <Words text="When do you want to exchange?" />
          <Reveal as="p" className="lead">Rates move every day. Pick the moment that suits you and see how each option works.</Reveal>
        </div>
        <RateTabs />
      </section>

      <section className="wrap section">
        <div className="section-head">
          <Words text="Then move it, hold it, spend it" />
          <Reveal as="p" className="lead">Everything that happens after the exchange, on one platform.</Reveal>
        </div>
        <ServiceStack />
      </section>

      <section className="wrap section numbers" aria-label="Vanderpump FX in numbers">
        {numbers.map((n, i) => (
          <Block key={n.value} className={`number tone-${n.tone}`} lag={i}>
            <strong><CountUp value={n.value} /></strong>
            <p>{n.text}</p>
          </Block>
        ))}
      </section>

      <section className="wrap section">
        <ScrollText text="We’re a London currency brokerage for businesses and private clients. You’ll deal with someone who understands what you’re paying for and why the timing matters." />
      </section>

      <section className="wrap section split">
        <TeamPhoto />
        <div>
          <Words text="A trader, not a ticket number" />
          <ul className="reasons">
            {reasons.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 0.08}><h3>{title}</h3><p>{text}</p></Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><Words text="What clients say" /></div>
        <Block><Testimonials /></Block>
      </section>

      <section className="wrap section">
        <div className="section-head"><Words text="Getting started takes three steps" /></div>
        <ol className="steps">
          {steps.map(([title, text, tone], i) => (
            <Block as="li" key={title} className={`step tone-${tone}`} lag={i * 1.5}>
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Block>
          ))}
        </ol>
      </section>

      <Cta />
    </>
  );
}
