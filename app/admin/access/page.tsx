import { ShieldCheck, UserPlus } from "lucide-react";
import { requireSuperAdmin } from "@/lib/admin-auth";
import { getAdminAccessOverview } from "@/lib/admin-users";
import { grantAdminAccess } from "@/app/admin/access/actions";

export default async function AdminAccess() {
  await requireSuperAdmin();
  const overview = await getAdminAccessOverview();

  return (
    <section className="adm-inbox">
      <div className="adm-heading">
        <div>
          <p className="adm-eyebrow">Super admin</p>
          <h1>Administrator access</h1>
          <p>Approve accounts that have created a sign-in but are waiting for admin access.</p>
        </div>
      </div>

      {!overview ? (
        <div className="adm-card"><p className="adm-empty">The Supabase service role key is not configured. Add SUPABASE_SERVICE_ROLE_KEY to enable access approval.</p></div>
      ) : (
        <>
          <div className="adm-card adm-access-form">
            <h2>Approve an account</h2>
            <form action={grantAdminAccess}>
              <label htmlFor="access-email">Account email</label>
              <div>
                <input id="access-email" name="email" type="email" placeholder="admin@example.com" required />
                <button className="adm-button" type="submit"><UserPlus size={18} aria-hidden="true" />Allow access</button>
              </div>
            </form>
          </div>

          <div className="adm-card">
            <h2>Waiting for approval ({overview.pending.length})</h2>
            {!overview.pending.length ? (
              <p className="adm-empty">No accounts are waiting for approval.</p>
            ) : (
              <div className="adm-access-list">
                {overview.pending.map((user) => (
                  <article key={user.id}>
                    <div><strong>{user.email}</strong><small>Created {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date(user.createdAt))}</small></div>
                    <form action={grantAdminAccess}>
                      <input type="hidden" name="email" value={user.email} />
                      <button className="adm-button" type="submit"><ShieldCheck size={18} aria-hidden="true" />Allow access</button>
                    </form>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="adm-card">
            <h2>Approved administrators ({overview.approved.length})</h2>
            <div className="adm-access-list">
              {overview.approved.map((profile) => (
                <article key={profile.id}>
                  <div><strong>{profile.email}</strong><small>{profile.role === "super_admin" ? "Super admin" : "Administrator"}</small></div>
                  <span className="adm-badge">Approved</span>
                </article>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
