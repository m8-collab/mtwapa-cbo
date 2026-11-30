import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHead from "@/components/PageHead";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Mtwapa Premier CBO by phone, email or WhatsApp." };

export default function Contact() {
  return (
    <>
      <PageHead title="Contact us" intro="We reply within two working days." />
      <section className="section">
        <div className="wrap two">
          <div className="card contact-panel">
            <h2>Get in touch</h2>
            <ul className="plain">
              <li>Location: {site.location}</li>
              <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
              {site.phones.map((p) => (<li key={p}>Phone: <a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>))}
              <li><a href={waLink(`Hello ${site.name}`)}>WhatsApp us</a></li>
              <li>Facebook: {site.facebookUrl ? <a href={site.facebookUrl}>{site.facebookName}</a> : site.facebookName}</li>
            </ul>
          </div>
          <div className="card contact-panel"><h2>Send us a message</h2><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
