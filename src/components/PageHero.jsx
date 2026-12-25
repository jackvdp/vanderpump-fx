import { Words } from "./motion";

export default function PageHero({ tone = "blue", title, lead, label, children, art }) {
  return (
    <section className="inset">
      <div className={`page-hero tone-${tone} ${art ? "has-art" : ""}`}>
        <div className="page-hero-copy">
          {label && <p className="label rise" style={{ "--i": 0 }}>{label}</p>}
          <Words as="h1" text={title} onLoad />
          <p className="lead rise" style={{ "--i": 3 }}>{lead}</p>
          {children && <div className="actions rise" style={{ "--i": 4 }}>{children}</div>}
        </div>
        {art && <div className="page-hero-art rise" style={{ "--i": 3 }}>{art}</div>}
      </div>
    </section>
  );
}
