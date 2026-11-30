import type { Metadata } from "next";
import { site, waLink } from "@/lib/site";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Get involved", description: "Volunteer, register a team, partner or sponsor." };

export default function GetInvolved() {
  const register = site.registerUrl || waLink(`Hello, I would like to register a team or player with ${site.name}`);
  const cards = [
    { t: "Volunteer", d: "Coach, help on match days, mentor a young person or lend a creative skill.", href: waLink(`Hello, I would like to volunteer with ${site.name}`), l: "Message us on WhatsApp" },
    { t: "Register a team or player", d: "Join the Mtwapa Premier League or our training and talent programs.", href: register, l: "Register" },
    { t: "Partner with us", d: "Schools, county and national government, NGOs, faith groups and development partners are welcome.", href: `mailto:${site.email}?subject=Partnership`, l: "Email us" },
    { t: "Sponsor or advertise", d: "Put your brand on jerseys, banners and events while backing youth talent.", href: `mailto:${site.email}?subject=Sponsorship`, l: "Ask about sponsorship" },
  ];
  return (
    <>
      <PageHead title="Get involved" intro="There is a place for everyone in this work." />
      <section className="section"><div className="wrap"><div className="grid">{cards.map((c) => (<article key={c.t} className="card"><h3>{c.t}</h3><p>{c.d}</p><a className="btn" href={c.href}>{c.l}</a></article>))}</div></div></section>
    </>
  );
}
