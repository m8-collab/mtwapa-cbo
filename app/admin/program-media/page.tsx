import { createClient } from "@/lib/supabase/server";
import { programs } from "@/lib/site";
import ProgramMediaUploader from "@/components/ProgramMediaUploader";
import { deleteProgramMedia } from "@/app/admin/program-media/actions";

export default async function AdminProgramMedia() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("program_media")
    .select("id,category,media_type,title,link_url,link_label")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <section>
      <h1>What We Do media</h1>
      <p>Add photos or YouTube/social media links to any What We Do category.</p>
      <ProgramMediaUploader />

      <h2 style={{ marginTop: "3rem" }}>Existing media</h2>
      {!items?.length ? <p>No media has been added yet.</p> : (
        <div className="grid">
          {items.map((item) => {
            const program = programs.find((entry) => entry.slug === item.category);
            return (
              <article className="card" key={item.id}>
                <p className="small">{program?.title ?? item.category}</p>
                <h3>{item.title}</h3>
                {item.media_type === "video_link" && (
                  <p><a href={item.link_url} target="_blank" rel="noopener noreferrer">{item.link_label}</a></p>
                )}
                <form action={deleteProgramMedia.bind(null, item.id)}>
                  <button className="btn ghost" type="submit">Delete</button>
                </form>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
