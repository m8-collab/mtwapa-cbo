import Link from "next/link";
import { site, programs, vision, mission, gallery, news } from "@/lib/site";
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
            <h1>Reaching talents. <em>Building</em> futures in Mtwapa.</h1>
            <p>{site.name} uses football, the arts, scholarships and enterprise to give young people in Mtwapa, Kilifi County the skills and the platform to succeed.</p>
            <div className="btns">
              <Link href="/get-involved" className="btn">Get involved</Link>
              <Link href="/about" className="btn ghost">Discover our work</Link>
            </div>
          </div>
          <div className="home-hero-media">
            <Photo className="home-hero-photo" src="/images/stadium.jpg" alt="The community gathered at a Mtwapa Premier League match" w={900} h={640} />
            <div className="home-hero-caption">
              <span>Community powered since 2022</span>
              <strong>More than a league. A platform for young people.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-impact-intro">
        <div className="wrap">
          <p className="eyebrow">Community impact</p>
          <h2>Transforming lives through opportunity</h2>
          <p>From the football field to the classroom and the community, we help young people discover their strengths and build a brighter future.</p>
        </div>
      </section>
      <Stats />

      <section className="section home-intro">
        <div className="wrap home-intro-grid">
          <div className="home-about-media">
            <Photo className="home-about-photo" src="/images/youth.jpg" alt="Mtwapa Premier players and community members together at a league event" w={700} h={500} />
            <span className="home-about-label">Rooted in Mtwapa</span>
          </div>
          <div className="home-about-copy">
            <p className="eyebrow">About Mtwapa Premier CBO</p>
            <h2>Local talent deserves room to grow.</h2>
            <p>We are a youth-led community organization creating opportunities through sport, education, creativity and enterprise. Our programs help young people build skills, find their voice and contribute to a stronger community.</p>
            <Link href="/about" className="more">Get to know us &rarr;</Link>
          </div>
        </div>
      </section>

      <section className="section home-programs">
        <div className="wrap">
          <div className="home-section-heading">
            <p className="eyebrow">Program components</p>
            <h2>Programs built around young people</h2>
            <p>Six connected areas of work help young people develop their talents and thrive on and off the field.</p>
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

      <section className="section home-gallery">
        <div className="wrap">
          <div className="home-section-heading">
            <p className="eyebrow">Life in our community</p>
            <h2>Our success in pictures</h2>
            <p>From packed match grounds to league champions, these moments capture the talent, teamwork and community behind Mtwapa Premier CBO.</p>
          </div>
          <div className="home-photo-scroller" role="region" aria-label="Recent community photos" tabIndex={0}>
            {gallery.slice(0, 8).map((g) => (
              <figure className="home-photo-card" key={g.src}>
                <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${g.src}`} target="_blank" rel="noreferrer" aria-label={`Open photo: ${g.caption}`}>
                  <Photo src={g.src} alt={g.alt} w={420} h={420} />
                </a>
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
          <Link href="/gallery" className="more">Explore the gallery &rarr;</Link>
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
          <p>Volunteer, register your team, sponsor a match or give by M-Pesa. Every contribution helps young talent grow.</p>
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
