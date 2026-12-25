import { useRouter } from "next/router";
import EnquiryForm from "../components/EnquiryForm";
import Meta from "../components/Meta";
import PageHero from "../components/PageHero";
import { Block, Reveal } from "../components/motion";
import contact from "../data/sections/form-info.json";
import { services } from "../data/services";
import { currencies, quoteTimings } from "../data/site";

// Turns the quote starter's choices, or an "about" link, into an opening message.
function starterFrom({ sell, buy, amount, when, about }) {
  const known = (code) => currencies.some(([c]) => c === code);
  if (known(sell) && known(buy)) {
    const sum = String(amount || "").replace(/[^\d.,]/g, "").slice(0, 20);
    return `I’d like a quote to exchange ${sum ? `${sum} ` : ""}${sell} into ${buy}, ${quoteTimings[when] || quoteTimings.now}.`;
  }
  if (about === "partnership") return "I’d like to find out about becoming a partner.";
  const service = services.find((s) => s.slug === about);
  return service ? `I’d like to know more about: ${service.name}.` : "";
}

export default function Contact() {
  const { query, isReady } = useRouter();
  const starter = isReady ? starterFrom(query) : "";
  return (
    <>
      <Meta title="Contact" description="Talk to Vanderpump FX about currency exchange, payments and accounts. Call, email or visit us in London." />
      <PageHero title="Let’s talk about your FX" lead="Send us a message, call, or visit the office. You’ll speak to a person." />
      <section className="wrap section contact">
        <Block><EnquiryForm key={starter} starter={starter} /></Block>
        <div className="contact-side">
          <Reveal className="contact-line"><h2>Call</h2><a href="tel:+442045801229">{contact.phone}</a></Reveal>
          <Reveal className="contact-line" delay={0.06}><h2>Email</h2><a href={`mailto:${contact.email}`}>{contact.email}</a></Reveal>
          <Reveal className="contact-line" delay={0.12}><h2>Visit</h2><p>{contact.location.first} {contact.location.second} {contact.location.third}</p></Reveal>
          <Block className="map" delay={0.1}>
            <iframe title="Map showing City Reach, London E14 9NN" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.012068491944!2d-0.020487334193956794!3d51.49464601945652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487602be05500001%3A0xab6af80f2ae3797b!2sCity%20Reach!5e0!3m2!1sen!2suk!4v1679860385704!5m2!1sen!2suk" />
          </Block>
        </div>
      </section>
    </>
  );
}
