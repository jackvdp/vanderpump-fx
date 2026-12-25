import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Button from "./Button";
import Icon from "./icons";
import { ease } from "./motion";
import { sendEnquiry } from "../lib/send-enquiry";
import contact from "../data/sections/form-info.json";

export default function EnquiryForm({ starter = "" }) {
  const [status, setStatus] = useState("idle"); // idle, sending, sent, failed

  const submit = async (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      await sendEnquiry(values);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="form-card" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div key="sent" className="sent" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease }}>
            <motion.span className="tone-pink" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}><Icon name="check" size={32} /></motion.span>
            <h2>Message sent</h2>
            <p>Thanks. A member of the team will be in touch soon.</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
            <label className="field"><span>Name</span><input id="name" name="name" autoComplete="name" required /></label>
            <label className="field"><span>Email</span><input id="email" name="email" type="email" autoComplete="email" required /></label>
            <label className="field"><span>How can we help?</span><textarea id="message" name="message" rows="6" required defaultValue={starter} /></label>
            {status === "failed" && (
              <p className="form-error" role="alert">Your message didn’t send. Please try again, or email <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
            )}
            <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
