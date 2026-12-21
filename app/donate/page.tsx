import type { Metadata } from "next";
import { site, sponsorship } from "@/lib/site";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Donate", description: "Support young talent in Mtwapa by M-Pesa paybill." };

export default function Donate() {
  return (
    <>
      <PageHead title="Donate" intro="Help us expand community sports, support youth talent and promote unity and positive leadership." />
      <section className="section">
        <div className="wrap two">
          <div className="card donate-panel">
            <h2>Give by M-Pesa</h2>
            <ol className="plain">
              <li>Open M-Pesa and choose Lipa na M-Pesa, then Paybill.</li>
              <li>Enter business number <code className="pay">{site.paybill}</code>.</li>
              <li>Enter account number <code className="pay">{site.account}</code>.</li>
              <li>Enter your amount and your M-Pesa PIN, then send.</li>
            </ol>
            {site.bank && <p><strong>Bank transfer:</strong> {site.bank}</p>}
            <p>Please confirm payment details with us before sending a large contribution.</p>
          </div>
          <div className="card donate-panel">
            <h2>What your gift supports</h2>
            <ul className="plain"><li>Quality equipment and kits for teams</li><li>Young talent in football and the arts</li><li>Scholarship and mentorship support</li><li>Community sports development and health awareness</li></ul>
            <h2>Sponsor the 2026 league</h2>
            <ul className="plain">{sponsorship.map((s) => (<li key={s.item}><strong>{s.item}.</strong> {s.detail}</li>))}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
