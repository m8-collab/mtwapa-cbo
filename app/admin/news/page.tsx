import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function saveNews(formData: FormData) {
  "use server";
  const supabase = await createClient();
  const title = String(formData.get("title") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const date = String(formData.get("date") || "").trim();
  const body = String(formData.get("body") || "").split("\n").map((line) => line.trim()).filter(Boolean);
  const imageUrl = String(formData.get("imageUrl") || "").trim();
  const published = formData.get("published") === "on";
  if (!title || !slug || !excerpt || !date || !body.length) throw new Error("Please complete all required news fields.");

  const { error } = await supabase.from("news_posts").insert({
    title, slug, excerpt, date, body,
    image_url: imageUrl || null,
    published,
    published_at: published ? new Date().toISOString() : null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/news");
  revalidatePath(`/news/${slug}`);
}

async function deleteNews(formData: FormData) {
  "use server";
  const supabase = await createClient();
  const id = String(formData.get("id") || "");
  if (!id) return;
  const { error } = await supabase.from("news_posts").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/news");
}

export default async function AdminNews() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("news_posts")
    .select("id,slug,title,date,published")
    .order("created_at", { ascending: false });

  return (
    <section>
      <h2>Create news post</h2>
      <form className="form" action={saveNews}>
        <div className="field"><label htmlFor="title">Title</label><input id="title" name="title" required /></div>
        <div className="field"><label htmlFor="slug">Slug</label><input id="slug" name="slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="community-update-2026" required /></div>
        <div className="field"><label htmlFor="excerpt">Summary</label><textarea id="excerpt" name="excerpt" rows={3} required /></div>
        <div className="field"><label htmlFor="date">Date</label><input id="date" name="date" placeholder="December 2026" required /></div>
        <div className="field"><label htmlFor="body">Post paragraphs</label><textarea id="body" name="body" rows={8} placeholder={"First paragraph.\n\nSecond paragraph."} required /></div>
        <div className="field"><label htmlFor="imageUrl">Cloudinary image URL (optional)</label><input id="imageUrl" name="imageUrl" type="url" /></div>
        <div className="field"><label><input type="checkbox" name="published" /> Publish immediately</label></div>
        <button className="btn" type="submit">Create post</button>
      </form>

      <h2 style={{ marginTop: "3rem" }}>Existing posts</h2>
      {!posts?.length ? <p>No posts found.</p> : (
        <div className="grid">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <p className="small">{post.date} - {post.published ? "Published" : "Draft"}</p>
              <h3>{post.title}</h3>
              <p><code>{post.slug}</code></p>
              <form action={deleteNews}><input type="hidden" name="id" value={post.id} /><button className="btn ghost" type="submit">Delete</button></form>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
