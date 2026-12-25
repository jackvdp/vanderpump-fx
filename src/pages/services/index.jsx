import Link from "next/link";
import Cta from "../../components/Cta";
import Icon from "../../components/icons";
import Meta from "../../components/Meta";
import PageHero from "../../components/PageHero";
import { Block, Reveal, Words } from "../../components/motion";
import { groups, servicesIn } from "../../data/services";

export default function Services() {
  return (
    <>
      <Meta title="Services" description="Currency exchange, international and mass payments, multi-currency accounts, expense cards and embedded finance from Vanderpump FX." />
      <PageHero title="Everything your money needs to travel" lead="Exchange it, move it, hold it, spend it, or build it into your own product.">
        <nav className="jump" aria-label="Service groups">
          {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.name}</a>)}
        </nav>
      </PageHero>
      {groups.map((group) => (
        <section key={group.id} id={group.id} className="wrap section group">
          <div className="group-head">
            <Words text={group.name} />
            <Reveal as="p" className="lead">{group.summary}</Reveal>
          </div>
          <ul className="tiles">
            {servicesIn(group.id).map((s, i) => (
              <Block as="li" key={s.slug} delay={(i % 3) * 0.07}>
                <Link href={`/services/${s.slug}/`} className={`tile tone-${group.tone}`}>
                  <h3>{s.name}</h3>
                  <p>{s.lead}</p>
                  <span className="tile-arrow"><Icon name="arrow" /></span>
                </Link>
              </Block>
            ))}
          </ul>
        </section>
      ))}
      <Cta />
    </>
  );
}
