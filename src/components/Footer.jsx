/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { groups, servicesIn } from "../data/services";
import { LINKEDIN, nav, OPEN_ACCOUNT } from "../data/site";
import contact from "../data/sections/form-info.json";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <img src="/img/logo.svg" alt="Vanderpump FX" width="200" height="70" />
            <address>
              {contact.location.first}<br />{contact.location.second}<br />{contact.location.third}
            </address>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a><br />
              <a href="tel:+442045801229">{contact.phone}</a>
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {groups.map((group) => (
              <div key={group.id}>
                <h2>{group.name}</h2>
                <ul>
                  {servicesIn(group.id).map((s) => (
                    <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Company</h2>
              <ul>
                {nav.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
                <li><a href={OPEN_ACCOUNT} target="_blank" rel="noopener noreferrer">Open an account</a></li>
                <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="legal">
          <p>Vanderpump FX has meticulously chosen top-notch fintech and foreign exchange partners to ensure our clients receive regulated services and products of the highest quality:</p>
          <p>Payment Services are provided by Equals Connect Limited, registered in England and Wales (registered no. 07131446). Registered Office: Vintners’ Place, 68 Upper Thames St, London, EC4V 3BJ. Equals Connect Limited are authorised by the Financial Conduct Authority to provide payment services (FRN: 671508).</p>
          <p>Cards are issued by Equals Money International Limited pursuant to license by Mastercard International Inc. Equals Money International Limited is registered in England and Wales (registered no. 09558664) and authorised by the Financial Conduct Authority to conduct electronic money service activities under the Electronic Money Regulations 2011 (FRN: 900493). Mastercard is a registered trademark of Mastercard International Inc.</p>
          <p>All testimonials, reviews, opinions or case studies presented on our website may not be indicative of all customers.</p>
        </div>
      </div>
    </footer>
  );
}
