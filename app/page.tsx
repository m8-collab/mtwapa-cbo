import Link from "next/link";
import { site, programs, vision, mission, news } from "@/lib/site";
import Stats from "@/components/Stats";
import ProgramCard from "@/components/ProgramCard";
import Photo from "@/components/Photo";

export default function Home() {
  return (
    <>
      <section className="home-hero-section">
        <div className="wrap home-hero">
          <div className="home-hero-copy">
            <p className="eyebrow">{site.tagline}</p>
            <h1>Empowering young people. <em>Strengthening</em> our community.</h1>
            <p>{site.name} creates opportunities in Mtwapa through mentorship, education, creative arts, sports and enterprise. We help young people build skills, develop their talents and contribute to community life.</p>
            <div className="btns">
              <Link href="/get-involved" className="btn">Get involved</Link>
              <Link href="/about" className="btn ghost">Discover our work</Link>
            </div>
          </div>
          <div className="home-hero-media">
            <Photo className="home-hero-photo" src="/images/WhatsApp Image 2026-12-01 at 12.14.12 AM (2).jpeg" alt="Mtwapa Premier CBO leaders at a youth empowerment event" w={900} h={640} />
            <div className="home-hero-caption">
              <span>Youth-led. Community-rooted.</span>
              <strong>Opening opportunities in Mtwapa, together.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-impact-intro">
        <div className="wrap">
          <p className="eyebrow">Community impact</p>
          <h2>Transforming lives through opportunity</h2>
          <p>We support young people to learn, create, lead and build livelihoods while contributing to a stronger, more inclusive community.</p>
        </div>
      </section>
      <Stats />

      <section className="section home-intro">
        <div className="wrap home-intro-grid">
          <div className="home-about-media">
            <Photo className="home-about-photo" src="/images/408A0063.jpg" alt="Mtwapa Premier CBO community and event photograph" w={700} h={500} />
            <span className="home-about-label">Rooted in Mtwapa</span>
          </div>
          <div className="home-about-copy">
            <p className="eyebrow">About Mtwapa Premier CBO</p>
            <h2>Many paths to a stronger future.</h2>
            <p>We are a youth-led community organization creating opportunities through education, mentorship, creative arts, enterprise, community action and sport. Football is one way we engage young people—not our only focus.</p>
            <Link href="/about" className="more">Get to know us &rarr;</Link>
          </div>
        </div>
      </section>

      <section className="section home-programs">
        <div className="wrap">
          <div className="home-section-heading">
            <p className="eyebrow">Program components</p>
            <h2>Programs built around young people</h2>
            <p>Our programs help young people learn, create, lead and build livelihoods through a range of opportunities.</p>
          </div>
          <div className="grid">{programs.map((p) => (<ProgramCard key={p.slug} p={p} />))}</div>
        </div>
      </section>

      <section className="band home-values">
        <div className="wrap home-values-inner">
          <p className="eyebrow">Our purpose</p>
          <h2>Building a stronger future together</h2>
          <div className="two">
            <div>
              <span className="home-purpose-label">Our vision</span>
              <p>{vision}</p>
            </div>
            <div>
              <span className="home-purpose-label">Our mission</span>
              <p>{mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-pillars">
        <div className="wrap">
          <div className="home-section-heading">
            <p className="eyebrow">What we stand for</p>
            <h2>Our six pillars</h2>
            <p>Explore the six areas through which we empower young people and strengthen our community.</p>
          </div>
          <div className="home-pillar-scroller" role="region" aria-label="Six CBO pillars. Scroll horizontally to explore." tabIndex={0}>
            {programs.map((p) => <ProgramCard key={p.slug} p={p} />)}
          </div>
          <p className="home-pillar-hint">Swipe or scroll sideways to explore all six pillars.</p>
        </div>
      </section>

      <section className="section home-news">
        <div className="wrap">
          <div className="home-section-heading">
            <p className="eyebrow">From the community</p>
            <h2>Latest news</h2>
          </div>
          <div className="grid">{news.map((n) => (<article className="home-news-card" key={n.slug}><p className="small">{n.date}</p><h3><Link href={`/news/${n.slug}`}>{n.title}</Link></h3><p>{n.excerpt}</p></article>))}</div>
        </div>
      </section>

      <section className="give home-give">
        <div className="wrap">
          <p className="eyebrow">Empowering young people in Mtwapa</p>
          <h2>Be part of the change</h2>
          <p>Volunteer, mentor a young person, support a program, partner with us or give by M-Pesa. Every contribution helps our community thrive.</p>
          <div className="btns"><Link href="/get-involved" className="btn">Get involved</Link><Link href="/donate" className="btn ghost">Donate</Link></div>
        </div>
      </section>

      <section className="section home-contact">
        <div className="wrap home-contact-grid">
          <div>
            <p className="eyebrow">Let’s work together</p>
            <h2>Connect with Mtwapa Premier CBO</h2>
            <p>Whether you want to volunteer, support a program or learn more about our work, we’d love to hear from you.</p>
            <Link href="/contact" className="btn">Contact us</Link>
          </div>
          <div className="home-contact-details">
            <div><span>Visit us</span><strong>{site.location}</strong></div>
            <div><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
            <div><span>Call</span><a href={`tel:${site.phones[0].replace(/\s/g, "")}`}>{site.phones[0]}</a></div>
          </div>
        </div>
      </section>
    </>
  );
}
