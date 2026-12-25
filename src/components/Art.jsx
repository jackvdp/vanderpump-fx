import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Icon from "./icons";
import RateChart from "./RateChart";
import { CountUp, ease, spring, useLoops } from "./motion";

// Steps through `length` states while visible. Holds on the last one when
// motion is reduced or paused.
function useCycle(ref, length, ms) {
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const { paused } = useLoops();
  const [step, setStep] = useState(length - 1);
  useEffect(() => {
    if (!inView || reduce || paused) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % length), ms);
    return () => clearInterval(timer);
  }, [inView, reduce, paused, length, ms]);
  return step;
}

const payments = [
  ["Fabric mill", "Milan", "€18,400.00"],
  ["Studio lease", "Dubai", "AED 32,000.00"],
  ["Freight partner", "Rotterdam", "€6,275.50"],
];

function Payments() {
  const ref = useRef(null);
  const step = useCycle(ref, payments.length + 1, 1100);
  return (
    <div className="art art-payments" ref={ref}>
      {payments.map(([who, where, amount], i) => {
        const sent = i < step;
        return (
          <motion.div key={who} className="pay-row" initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ ...spring, delay: i * 0.12 }}>
            <motion.span className="pay-status" initial={false} animate={{ backgroundColor: sent ? "#e6007e" : "#d8eefb", color: sent ? "#ffffff" : "#0d1b3d", scale: sent ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.4 }}>
              <Icon name={sent ? "check" : "arrow"} size={16} />
            </motion.span>
            <span><strong>{who}</strong><small>{where}</small></span>
            <span className="pay-amount"><strong>{amount}</strong><small>{sent ? "Sent" : "Sending"}</small></span>
          </motion.div>
        );
      })}
    </div>
  );
}

const balances = [["GBP", "£", 84250.4, "pink"], ["EUR", "€", 61908.15, "blue"], ["USD", "$", 47320, "ink"], ["JPY", "¥", 2180000, "white"]];

function Accounts() {
  return (
    <div className="art art-accounts">
      {balances.map(([code, symbol, amount, tone], i) => (
        <motion.div key={code} className={`balance tone-${tone}`} initial={{ opacity: 0, scale: 0.8, y: 50 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ ...spring, delay: i * 0.1 }}>
          <span>{code}</span>
          <strong>{symbol}<CountUp value={amount} decimals={code === "JPY" ? 0 : 2} /></strong>
        </motion.div>
      ))}
    </div>
  );
}

const cards = [["Travel", "£640 of £1,000", 0.64, "ink"], ["Ad spend", "£2,150 of £2,500", 0.86, "blue"], ["Site team", "£310 of £800", 0.39, "pink"]];
const fan = [{ rotate: -13, x: "-46%", y: "6%" }, { rotate: -1, x: "0%", y: "-4%" }, { rotate: 11, x: "46%", y: "6%" }];

function Cards() {
  return (
    <motion.div className="art art-cards" initial="stacked" whileInView="fanned" viewport={{ once: true, amount: 0.4 }}>
      {cards.map(([name, spent, share, tone], i) => (
        <motion.div key={name} className={`paycard tone-${tone}`} variants={{ stacked: { rotate: 0, x: "0%", y: "30%", opacity: 0 }, fanned: { ...fan[i], opacity: 1 } }} transition={{ ...spring, stiffness: 120, delay: i * 0.08 }} whileHover={{ y: "-10%", zIndex: 3 }}>
          <strong>{name}</strong>
          <span className="paycard-limit">
            <small>{spent}</small>
            <span className="meter"><motion.i variants={{ stacked: { scaleX: 0 }, fanned: { scaleX: share } }} transition={{ duration: 1, delay: 0.5 + i * 0.12, ease }} /></span>
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

const brands = [["#e6007e", "#ffffff"], ["#a3daf8", "#0d1b3d"], ["#0d1b3d", "#ffffff"]];

function Embedded() {
  const ref = useRef(null);
  const [colour, text] = brands[useCycle(ref, brands.length, 1900)];
  return (
    <div className="art art-embedded" ref={ref}>
      <div className="app">
        <motion.div className="app-head" animate={{ backgroundColor: colour, color: text }} transition={{ duration: 0.6 }}>
          <span>Your brand</span>
          <strong>£12,480.00</strong>
        </motion.div>
        <div className="app-actions">
          {["Pay", "Convert", "Cards"].map((label) => (
            <motion.span key={label} animate={{ backgroundColor: colour, color: text }} transition={{ duration: 0.6, delay: 0.08 }}>{label}</motion.span>
          ))}
        </div>
        <div className="app-lines"><i /><i /><i /></div>
      </div>
    </div>
  );
}

const Rate = ({ mode }) => <div className="art art-rate"><RateChart mode={mode} /></div>;
const all = { rate: Rate, payments: Payments, accounts: Accounts, cards: Cards, embedded: Embedded };

export default function Art({ name, mode }) {
  const Piece = all[name];
  return <Piece mode={mode} />;
}
