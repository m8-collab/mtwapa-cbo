import type { Metadata } from "next";
import { site, vision, mission, values, objectives, beneficiaries, partnersWelcome, impact, futurePlans } from "@/lib/site";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "About us", description: "Who we are, our vision, mission, values and leadership." };

const List = ({ items }: { items: string[] }) => (<ul className="plain">{items.map((i) => (<li key={i}>{i}</li>))}</ul>);

export default function About() {
  return (
    <>
      <PageHead title="About us" intro={`${site.name}: ${site.tagline}.`} />
      <section className="section">
        <div className="wrap">
          <h2>Who we are</h2>
          <p>{site.name} is a registered, non-profit, youth-led community-based organization headquartered in {site.location}. Our purpose is to empower young people and strengthen the community through education, mentorship, creative arts, enterprise, community action and sports. Football is one of our programs and one way we bring young people together; it sits alongside our other areas of work.</p>
          <p>We use different approaches to respond to community needs, helping young people build skills, confidence and opportunities to contribute.</p>
          <div className="two"><div><h2>Our vision</h2><p>{vision}</p></div><div><h2>Our mission</h2><p>{mission}</p></div></div>
          <h2>Core values</h2>
          <ul className="values">{values.map((v) => (<li key={v}>{v}</li>))}</ul>
          <h2>Our objectives</h2>
          <List items={objectives} />
          <div className="two">
            <div><h2>Who we serve</h2><List items={beneficiaries} /></div>
            <div><h2>Where we work</h2><p>We operate in Mtwapa and across Kilifi County, and we want to expand to neighbouring counties through partnerships.</p></div>
          </div>
          <h2>Leadership</h2>
          <p>We are guided by dedicated community leaders and an elected executive committee responsible for strategy, governance and running our programs.</p>
          <p><strong>Chairman:</strong> Mr. Ali Nassir</p>
          <div className="two">
            <div><h2>Our impact</h2><List items={impact} /></div>
            <div><h2>Future plans</h2><List items={futurePlans} /></div>
          </div>
          <h2>Partners we welcome</h2>
          <ul className="tags">{partnersWelcome.map((p) => (<li key={p}>{p}</li>))}</ul>
        </div>
      </section>
    </>
  );
}
