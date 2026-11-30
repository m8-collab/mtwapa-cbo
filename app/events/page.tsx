import type { Metadata } from "next";
import { results, fields } from "@/lib/site";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Events and results", description: "Mtwapa Premier League 2026 calendar, grounds and latest match results." };

export default function Events() {
  return (
    <>
      <PageHead title="Events and results" intro="The Mtwapa Premier League 2026, fifth edition." />
      <section className="section">
        <div className="wrap">
          <article className="card events-calendar">
            <h2>League calendar</h2>
            <p>The 2026 league began in mid-March and runs through to mid-December, with matches played at weekends across eight fields.</p>
            <ul className="values">{fields.map((f) => (<li key={f}>{f}</li>))}</ul>
          </article>
          <h2>Latest match report</h2>
          {results.map((day) => (
            <div key={day.label} className="table-wrap">
              <table className="results">
                <caption>{day.label}</caption>
                <thead><tr><th>Ground</th><th>Home</th><th>Score</th><th>Away</th></tr></thead>
                <tbody>{day.rows.map((r, i) => (<tr key={i}><td>{r[0]}</td><td>{r[1]}</td><td className="s">{r[2] ?? "-"} : {r[4] ?? "-"}</td><td>{r[3]}</td></tr>))}</tbody>
              </table>
            </div>
          ))}
          <p className="small">Results are from our official match report. Follow #SportsNaUpendo for updates.</p>
        </div>
      </section>
    </>
  );
}
