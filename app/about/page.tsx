import type { Metadata } from "next";
import Link from "next/link";
import { site, vision, mission, values, objectives, beneficiaries, partnersWelcome, impact, futurePlans } from "@/lib/site";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";

export const metadata: Metadata = { title: "About us", description: "Who we are, our vision, mission, values and leadership." };

const List = ({ items }: { items: string[] }) => (<ul className="plain">{items.map((i) => (<li key={i}>{i}</li>))}</ul>);

export default function About() {
  return (
    <>
      <PageHead title="About us" intro={`${site.name}: ${site.tagline}.`} />
      <section className="section about-overview">
        <div className="wrap about-overview-grid">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2>A community organization creating opportunities for young people.</h2>
            <p>{site.name} is a registered, non-profit, youth-led community-based organization headquartered in {site.location}. Our purpose is to empower young people and strengthen the community through education, mentorship, creative arts, enterprise, community action and sports. Football is one of our programs and one way we bring young people together; it sits alongside our other areas of work.</p>
            <p>We use different approaches to respond to community needs, helping young people build skills, confidence and opportunities to contribute.</p>
          </div>
          <Photo className="side-photo about-overview-photo" src="/images/408A0063.jpg" alt="Mtwapa Premier CBO community and event photograph" w={700} h={500} />
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <div className="two about-purpose-grid">
            <article className="card"><h2>Our vision</h2><p>{vision}</p></article>
            <article className="card"><h2>Our mission</h2><p>{mission}</p></article>
          </div>
          <h2>Core values</h2>
          <ul className="values">{values.map((v) => (<li key={v}>{v}</li>))}</ul>
          <h2>Our objectives</h2>
          <List items={objectives} />
          <div className="two about-info-grid">
            <article className="card"><h2>Who we serve</h2><List items={beneficiaries} /></article>
            <article className="card"><h2>Where we work</h2><p>We operate in Mtwapa and across Kilifi County, and we want to expand to neighbouring counties through partnerships.</p></article>
          </div>
          <h2>Leadership</h2>
          <p>We are guided by dedicated community leaders and an elected executive committee responsible for strategy, governance and running our programs.</p>
          <p><strong>Chairman:</strong> Mr. Ali Nassir</p>
          <div className="two about-info-grid">
            <article className="card"><h2>Our impact</h2><List items={impact} /></article>
            <article className="card"><h2>Future plans</h2><List items={futurePlans} /></article>
          </div>
          <h2>Partners we welcome</h2>
          <ul className="tags">{partnersWelcome.map((p) => (<li key={p}>{p}</li>))}</ul>
        </div>
      </section>
      <section className="give">
        <div className="wrap">
          <h2>Help create more opportunities</h2>
          <p>Volunteer, share your skills or partner with us to support young people and the wider community.</p>
          <Link href="/get-involved" className="btn">Get involved</Link>
        </div>
      </section>
    </>
  );
}
