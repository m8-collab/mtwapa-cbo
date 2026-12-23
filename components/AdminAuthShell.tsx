import Link from "next/link";
import type { ReactNode } from "react";
import Photo from "./Photo";

export default function AdminAuthShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="auth-shell">
      <div className="auth-visual">
        <Photo className="auth-visual-photo" src="/images/408A0063.jpg" alt="Mtwapa Premier CBO community members" w={900} h={1100} />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-brand">
          <Photo src="/images/cbo-logo.jpeg" alt="" w={56} h={56} />
          <span>Mtwapa Premier CBO</span>
        </div>
        <div className="auth-visual-copy">
          <p>Administrator portal</p>
          <h2>Manage your community, faster.</h2>
          <span>Publish updates, organize media and keep every pillar current from one secure workspace.</span>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-wrap">
          <Link href="/" className="auth-mobile-brand">
            <Photo src="/images/cbo-logo.jpeg" alt="" w={42} h={42} />
            <span>Mtwapa Premier CBO</span>
          </Link>
          <p className="auth-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
