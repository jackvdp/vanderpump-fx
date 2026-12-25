import { useState } from "react";
import { useRouter } from "next/router";
import { motion } from "motion/react";
import Button from "./Button";
import Icon from "./icons";
import { currencies } from "../data/site";

const Options = () =>
  currencies.map(([code, name]) => (
    <option key={code} value={code}>{code} – {name}</option>
  ));

// Collects the basics, then hands over to the enquiry form with the message
// already written. It never shows a rate, because we don't have a live feed.
export default function QuoteStarter() {
  const router = useRouter();
  const [form, setForm] = useState({ sell: "GBP", buy: "EUR", amount: "", when: "now" });
  const [turns, setTurns] = useState(0);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const swap = () => {
    setTurns((t) => t + 1);
    setForm((f) => ({ ...f, sell: f.buy, buy: f.sell }));
  };
  const submit = (e) => {
    e.preventDefault();
    router.push({ pathname: "/contact/", query: form });
  };

  return (
    <form className="quote" onSubmit={submit} aria-label="Start a quote">
      <label className="field">
        <span>I have</span>
        <select id="quote-sell" value={form.sell} onChange={set("sell")}><Options /></select>
      </label>
      <button type="button" className="swap" onClick={swap} aria-label="Swap the two currencies">
        <motion.span animate={{ rotate: turns * 180 }} transition={{ type: "spring", stiffness: 200, damping: 16 }}>
          <Icon name="swap" />
        </motion.span>
      </button>
      <label className="field">
        <span>I need</span>
        <select id="quote-buy" value={form.buy} onChange={set("buy")}><Options /></select>
      </label>
      <label className="field">
        <span>Amount in {form.sell}</span>
        <input id="quote-amount" inputMode="decimal" placeholder="50,000" value={form.amount} onChange={set("amount")} />
      </label>
      <label className="field">
        <span>When</span>
        <select id="quote-when" value={form.when} onChange={set("when")}>
          <option value="now">Now</option>
          <option value="month">Within a month</option>
          <option value="later">Later, fix my rate</option>
          <option value="watching">When the rate is right</option>
        </select>
      </label>
      <Button type="submit">Get a quote</Button>
    </form>
  );
}
