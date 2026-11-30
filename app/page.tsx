import Link from "next/link";
import { site, programs, vision, mission, gallery, news } from "@/lib/site";
import Stats from "@/components/Stats";
import ProgramCard from "@/components/ProgramCard";
import Photo from "@/components/Photo";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{site.tagline}</p>
            <h1>Reaching talents. <em>Building</em> futures in Mtwapa.</h1>
            <p>{site.name} uses football, the arts, scholarships and enterprise to give young people in Mtwapa, Kilifi County the skills and the platform to succeed.</p>
            <div className="btns">
              <Link href="/programs" className="btn">What we do</Link>
              <Link href="/get-involved" className="btn ghost">Get involved</Link>
            </div>
          </div>
          <Photo className="hero-photo" src="/images/stadium.jpg" alt="Crowds watching a Mtwapa Premier match from the stands" w={720} h={257} />
        </div>
      </section>
      <svg className="tide" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <rect width="1440" height="60" fill="#fff" />
        <path d="M0 0h1440v20c-120 30-240 30-360 10S840 0 720 10 480 50 360 40 120 10 0 30z" fill="#0B3C49" />
      </svg>

      <section className="section">
        <div className="wrap two">
          <div>
            <h2>About {site.name}</h2>
            <p>We are a non-profit, youth-led organization based in Mtwapa. Started by passionate young people to nurture football talent, we now work across six areas to reduce unemployment, crime and drug abuse and to open doors for the next generation.</p>
            <Link href="/about" className="more">Read our story &rarr;</Link>
          </div>
          <ul className="tags" aria-label="Our focus areas">{programs.map((p) => (<li key={p.slug}>{p.tag}</li>))}</ul>
        </div>
      </section>

      <Stats />

      <section className="section">
        <div className="wrap">
          <h2>What we do</h2>
          <p>Six programs, one goal: every young person in Mtwapa has a chance to excel on and off the field.</p>
          <div className="grid">{programs.map((p) => (<ProgramCard key={p.slug} p={p} />))}</div>
        </div>
      </section>

      <section className="band">
        <div className="wrap two">
          <div><h2>Our vision</h2><p>{vision}</p></div>
          <div><h2>Our mission</h2><p>{mission}</p></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Our success in pictures</h2>
          <p>From packed match grounds to league champions, these moments capture the talent, teamwork and community behind Mtwapa Premier CBO.</p>
          <div className="home-photo-strip" role="region" aria-label="Scroll through Mtwapa Premier CBO achievements" tabIndex={0}>
            {gallery.map((g) => (<figure key={g.src}><Photo src={g.src} alt={g.alt} w={420} h={260} /><figcaption>{g.caption}</figcaption></figure>))}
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
