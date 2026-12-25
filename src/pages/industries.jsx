import Link from "next/link";
import Cta from "../components/Cta";
import Icon from "../components/icons";
import Meta from "../components/Meta";
import PageHero from "../components/PageHero";
import { Block } from "../components/motion";
import { industries } from "../data/industries";
import { services } from "../data/services";

const nameOf = (slug) => services.find((s) => s.slug === slug).name;

export default function Industries() {
  return (
    <>
      <Meta title="Industries" description="How Vanderpump FX supports travel, education, accountancy, trading platforms, iGaming, digital asset firms, fintechs and property businesses." />
      <PageHero tone="blush" title="Built around how your business gets paid" lead="Every sector moves money differently. Here’s where we usually start." />
      <section className="wrap section">
        <ul className="sectors">
          {industries.map((item, i) => (
            <Block as="li" key={item.id} id={item.id} className={`sector tone-${item.tone}`} from={i % 2 ? "right" : "left"}>
              <h2>{item.name}</h2>
              <p>{item.text}</p>
              <ul className="chips">
                {item.services.map((slug) => (
                  <li key={slug}><Link href={`/services/${slug}/`}>{nameOf(slug)}<Icon name="arrow" size={16} /></Link></li>
                ))}
              </ul>
            </Block>
          ))}
        </ul>
      </section>
      <Cta title="Don’t see your sector?" text="We work with all kinds of businesses and private clients. Tell us how you get paid and we’ll take it from there." />
    </>
  );
}
