import Cta from "../components/Cta";
import Icon from "../components/icons";
import Meta from "../components/Meta";
import PageHero from "../components/PageHero";
import { Block, Reveal, Words } from "../components/motion";

const facts = [
  ["Provided by an authorised firm", "Payment services are provided by our partner Equals Connect Limited, authorised by the Financial Conduct Authority. Firm Reference Number: 671508.", "blue"],
  ["Your money is kept separate", "Client funds are held in safeguarded accounts, apart from the provider’s own money.", "blush"],
  ["Checks on every account", "Identity and business checks, and payment monitoring, help keep fraud out.", "mist"],
];

const safety = [
  "Never share your password or a one-time passcode with anyone, including us.",
  "If you’re told our bank details have changed, call us on a number you already have before you pay.",
  "Take your time. Pressure to act quickly is a common sign of fraud.",
];

export default function Security() {
  return (
    <>
      <Meta title="Security" description="How your money is protected when you exchange currency and make payments with Vanderpump FX." />
      <PageHero title="Your money, looked after" lead="Who provides our payment services, how your funds are held and what that protection does and doesn’t cover." />
      <section className="wrap section">
        <ul className="numbers">
          {facts.map(([title, text, tone], i) => (
            <Block as="li" key={title} className={`step tone-${tone}`} lag={i}><h2>{title}</h2><p>{text}</p></Block>
          ))}
        </ul>
      </section>
      <section className="wrap section suits">
        <div>
          <Words text="Staying safe" />
          <ul>
            {safety.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 0.08}><span><Icon name="check" size={18} /></span>{item}</Reveal>
            ))}
          </ul>
        </div>
        <Block className="note tone-blush" from="right">
          <h2>What safeguarding means</h2>
          <p>Safeguarding isn’t the same as deposit protection. Payment accounts aren’t covered by the Financial Services Compensation Scheme.</p>
          <p>You can check any firm’s status on the <a href="https://register.fca.org.uk/" target="_blank" rel="noopener noreferrer">FCA Register</a>.</p>
        </Block>
      </section>
      <Cta title="Questions about security?" text="Ask us anything about how your money is handled." />
    </>
  );
}
