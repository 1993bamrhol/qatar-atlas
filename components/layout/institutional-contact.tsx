import type {Locale} from "@/types";
import {CONTACT_EMAIL,PRIVACY_EMAIL,institutionalCopy} from "@/lib/institutional-contact";

export function InstitutionalContact({locale}:{locale:Locale}){
  const d=institutionalCopy[locale];
  return <section className="qa-institutional-contact" aria-labelledby="institutional-contact-heading">
    <h2 id="institutional-contact-heading">{d.heading}</h2>
    <p>{d.owner}</p>
    <p>{d.independence}</p>
    <p>{d.contact} · {d.corrections}: <a className="qa-contact-link" href={"mailto:"+CONTACT_EMAIL}><bdi dir="ltr">{CONTACT_EMAIL}</bdi></a></p>
    <p>{d.privacy}: <a className="qa-contact-link" href={"mailto:"+PRIVACY_EMAIL}><bdi dir="ltr">{PRIVACY_EMAIL}</bdi></a></p>
  </section>;
}
