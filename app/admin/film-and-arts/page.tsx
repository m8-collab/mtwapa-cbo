import { createClient } from "@/lib/supabase/server";
import FilmAndArtsUploader from "@/components/FilmAndArtsUploader";
import { deleteFilmAndArtsItem } from "@/app/admin/film-and-arts/actions";

export default async function AdminFilmAndArts() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("film_art_items")
    .select("id,caption,link_url,link_label")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <section>
      <h2>Add Film and Arts item</h2>
      <p>Upload a photo and add its YouTube, Facebook, Instagram, TikTok or other social media link.</p>
      <FilmAndArtsUploader />

      <h2 style={{ marginTop: "3rem" }}>Existing items</h2>
      {!items?.length ? <p>No Film and Arts items found.</p> : (
        <div className="grid">
          {items.map((item) => (
            <article className="card" key={item.id}>
              <h3>{item.caption}</h3>
              <p><a href={item.link_url} target="_blank" rel="noopener noreferrer">{item.link_label}</a></p>
              <form action={deleteFilmAndArtsItem.bind(null, item.id)}>
                <button className="btn ghost" type="submit">Delete</button>
              </form>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
