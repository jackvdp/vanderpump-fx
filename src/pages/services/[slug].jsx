import Link from "next/link";
import Art from "../../components/Art";
import Button from "../../components/Button";
import Cta from "../../components/Cta";
import Icon from "../../components/icons";
import Meta from "../../components/Meta";
import PageHero from "../../components/PageHero";
import { Block, Reveal, Words } from "../../components/motion";
import { groupOf, services, servicesIn } from "../../data/services";

export function getStaticPaths() {
  return { paths: services.map(({ slug }) => ({ params: { slug } })), fallback: false };
}
export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}

export default function Service({ slug }) {
  const service = services.find((s) => s.slug === slug);
  const group = groupOf(service);
  const related = servicesIn(group.id).filter((s) => s.slug !== slug);
  return (
    <>
      <Meta title={service.name} description={service.lead} />
      <PageHero tone={group.tone} label={service.name} title={service.title} lead={service.lead} art={<Art name={group.art} mode={service.mode} />}>
        <Button href={`/contact/?about=${slug}`} variant={group.tone === "pink" ? "white" : "pink"}>Talk to us</Button>
      </PageHero>

      <section className="wrap section">
        <div className="section-head"><Words text="How it helps" /></div>
        <ul className={`points count-${service.points.length}`}>
          {service.points.map(([title, text], i) => (
            <Block as="li" key={title} lag={i % 3}><h3>{title}</h3><p>{text}</p></Block>
          ))}
        </ul>
      </section>

      <section className="wrap section suits">
        <div>
          <Words text="Good for" />
          <ul>
            {service.suits.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 0.08}><span><Icon name="check" size={18} /></span>{item}</Reveal>
            ))}
          </ul>
        </div>
        {service.note && (
          <Block className="note tone-blush" from="right"><h2>Before you decide</h2><p>{service.note}</p></Block>
        )}
      </section>

      <section className="wrap section">
        <div className="section-head"><Words text={`More in ${group.name.toLowerCase()}`} /></div>
        <ul className="related">
          {related.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 0.05}>
              <Link href={`/services/${s.slug}/`}><span>{s.name}</span><Icon name="arrow" /></Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}
