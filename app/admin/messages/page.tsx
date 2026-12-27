import { Mail, CheckCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { markAllMessagesRead, markMessageRead } from "@/app/admin/messages/actions";

export default async function AdminMessages() {
  const supabase = await createClient();
  const { data: messages, error } = await supabase
    .from("contact_messages")
    .select("id,name,email,subject,message,is_read,created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);

  const unread = (messages ?? []).filter((message) => !message.is_read).length;
  return (
    <section className="adm-inbox">
      <div className="adm-heading">
        <div>
          <p className="adm-eyebrow">Website enquiries</p>
          <h1>Messages</h1>
          <p>{unread ? `${unread} unread message${unread === 1 ? "" : "s"}` : "All messages have been read."}</p>
        </div>
        {unread > 0 && (
          <form action={markAllMessagesRead}>
            <button className="adm-button" type="submit"><CheckCheck size={18} aria-hidden="true" />Mark all read</button>
          </form>
        )}
      </div>

      {!messages?.length ? (
        <div className="adm-card"><p className="adm-empty">No website messages yet.</p></div>
      ) : (
        <div className="adm-message-list">
          {messages.map((message) => (
            <article className={`adm-message${message.is_read ? "" : " is-unread"}`} key={message.id}>
              <div className="adm-message-head">
                <span className="adm-chip tone-soft"><Mail size={20} aria-hidden="true" /></span>
                <div>
                  <h2>{message.subject}</h2>
                  <p>{message.name} · <a href={`mailto:${message.email}`}>{message.email}</a></p>
                </div>
                <time dateTime={message.created_at}>
                  {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(message.created_at))}
                </time>
              </div>
              <p className="adm-message-body">{message.message}</p>
              <div className="adm-message-actions">
                <a className="adm-button" href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}>Reply by email</a>
                {!message.is_read && (
                  <form action={markMessageRead.bind(null, message.id)}>
                    <button className="adm-button ghost" type="submit">Mark read</button>
                  </form>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
