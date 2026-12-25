import Button from "../components/Button";
import Cta from "../components/Cta";
import Meta from "../components/Meta";
import PageHero from "../components/PageHero";
import { Block, Words } from "../components/motion";

const points = [
  ["Earn on every trade", "Introduce a client and earn commission on every transaction they make with us.", "blue"],
  ["Know where things stand", "We keep in regular contact and update you on the status of each referral.", "blush"],
  ["Treated like a client", "You get the same support and the same direct line as the people you introduce.", "mist"],
];

const kinds = [
  ["Partners", "Add currency exchange to what you already offer, and give your clients one less thing to arrange."],
  ["Affiliates", "Refer people from your site or network. Affiliates are paid on a cost-per-acquisition basis."],
  ["Introducing brokers", "Bring your book to a team that looks after it, and build a second line of revenue."],
];

export default function Partners() {
  return (
    <>
      <Meta title="Partners" description="Earn commission by introducing clients to Vanderpump FX. For partners, affiliates and introducing brokers." />
      <PageHero tone="pink" title="Introduce a client, share the reward" lead="For partners, affiliates and introducing brokers who want a new revenue stream without a new product to build.">
        <Button href="/contact/?about=partnership" variant="white">Become a partner</Button>
      </PageHero>
      <section className="wrap section">
        <ul className="numbers">
          {points.map(([title, text, tone], i) => (
            <Block as="li" key={title} className={`step tone-${tone}`} delay={i * 0.1}><h2>{title}</h2><p>{text}</p></Block>
          ))}
        </ul>
      </section>
      <section className="wrap section">
        <div className="section-head"><Words text="Three ways to work with us" /></div>
        <ul className="points count-3">
          {kinds.map(([title, text], i) => (
            <Block as="li" key={title} delay={i * 0.08}><h3>{title}</h3><p>{text}</p></Block>
          ))}
        </ul>
      </section>
      <Cta title="Let’s work together" text="Tell us about your clients and we’ll explain how the numbers work." />
    </>
  );
}
