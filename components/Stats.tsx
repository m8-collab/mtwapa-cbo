import { stats } from "@/lib/site";

export default function Stats() {
  return (
    <section className="stats" aria-label="Our work at a glance">
      <div className="wrap">
        <dl>
          {stats.map((s) => (
            <div key={s.l}><dt>{s.l}</dt><dd>{s.n}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
