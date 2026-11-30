import Link from "next/link";
import { site, programs, vision, mission, gallery, news } from "@/lib/site";
import Stats from "@/components/Stats";
import ProgramCard from "@/components/ProgramCard";
import Photo from "@/components/Photo";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid home-hero">
          <div className="home-hero-copy">
            <p className="eyebrow">{site.tagline}</p>
            <h1>Reaching talents. <em>Building</em> futures in Mtwapa.</h1>
            <p>{site.name} uses football, the arts, scholarships and enterprise to give young people in Mtwapa, Kilifi County the skills and the platform to succeed.</p>
            <div className="btns">
              <Link href="/get-involved" className="btn">Get involved</Link>
              <Link href="/programs" className="btn ghost">Explore our programs</Link>
            </div>
          </div>
          <div className="home-hero-media">
            <Photo className="hero-photo" src="/images/stadium.jpg" alt="Crowds watching a Mtwapa Premier match from the stands" w={900} h={640} />
            <div className="home-hero-caption">
              <span>Community powered since 2022</span>
              <strong>More than a league. A platform for young people.</strong>
            </div>
          </div>
        </div>
      </section>
      <svg className="tide" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <rect width="1440" height="60" fill="#fff" />
        <path d="M0 0h1440v20c-120 30-240 30-360 10S840 0 720 10 480 50 360 40 120 10 0 30z" fill="#0B3C49" />
      </svg>

      <section className="section home-intro">
        <div className="wrap home-intro-grid">
          <div>
            <p className="eyebrow">Rooted in Mtwapa</p>
            <h2>Local talent deserves room to grow.</h2>
          </div>
          <div>
            <p>We are a youth-led community organization creating opportunities through sport, education, creativity and enterprise. Our programs help young people build skills, find their voice and contribute to a stronger community.</p>
            <Link href="/about" className="more">Get to know us &rarr;</Link>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section home-programs">
        <div className="wrap">
          <p className="eyebrow">Where opportunity begins</p>
          <h2>Programs built around young people</h2>
          <p>Six connected areas of work help young people develop their talents and thrive on and off the field.</p>
          <div className="grid">{programs.map((p) => (<ProgramCard key={p.slug} p={p} />))}</div>
        </div>
      </section>

      <section className="band home-values">
        <div className="wrap two">
          <div><h2>Our vision</h2><p>{vision}</p></div>
          <div><h2>Our mission</h2><p>{mission}</p></div>
        </div>
      </section>

      <section className="section home-gallery">
        <div className="wrap">
          <h2>Our success in pictures</h2>
          <p>From packed match grounds to league champions, these moments capture the talent, teamwork and community behind Mtwapa Premier CBO.</p>
          <div className="home-photo-grid">
            {gallery.map((g) => (<figure key={g.src}><Photo src={g.src} alt={g.alt} w={420} h={420} /></figure>))}
          </div>
          <Link href="/gallery" className="more">See all photos &rarr;</Link>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>Latest news</h2>
          <div className="grid">{news.map((n) => (<article key={n.slug}><p className="small">{n.date}</p><h3><Link href={`/news/${n.slug}`}>{n.title}</Link></h3><p>{n.excerpt}</p></article>))}</div>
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

      <section className="give">
        <div className="wrap">
          <p className="eyebrow">Empowering young people in Mtwapa</p>
          <h2>Be part of the change</h2>
          <p>Volunteer, register your team, sponsor a match or give by M-Pesa. Every contribution helps young talent grow.</p>
          <div className="btns"><Link href="/get-involved" className="btn">Get involved</Link><Link href="/donate" className="btn ghost">Donate</Link></div>
        </div>
      </section>
    </>
  );
}
