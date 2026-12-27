import type { Metadata } from "next";
import { site } from "@/lib/site";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Privacy and terms" };

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy and terms" intro="Last updated November 2026." />
      <section className="section">
        <div className="wrap">
          <h2>Privacy</h2>
          <p>This website does not use advertising trackers. We use Microsoft Clarity, a free analytics tool, to see how visitors use the site (for example which pages are viewed and where people click and scroll) so we can improve it. Clarity may set cookies and does not record what you type into forms. If you send us a message through the contact form, we receive your name, email address and message so we can reply. We do not sell or share this information.</p>
          <p>Contact form messages may pass through a third-party form service. Links to WhatsApp, email and M-Pesa open those services, which have their own privacy policies.</p>
          <h2>Terms of use</h2>
          <p>The content on this site is provided for information about {site.name}. Photos and logos belong to the organization and must not be reused without permission. Please confirm payment details with us before sending large contributions.</p>
          <h2>Contact</h2>
          <p>Questions about this page: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
