import { createClient } from "@/lib/supabase/server";
import NewsUploader from "@/components/NewsUploader";
import { deleteNews } from "@/app/admin/news/actions";

export default async function AdminNews() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("news_posts")
    .select("id,slug,title,date,published")
    .order("created_at", { ascending: false });

  return (
    <section>
      <h2>Create news post</h2>
      <NewsUploader />

      <h2 style={{ marginTop: "3rem" }}>Existing posts</h2>
      {!posts?.length ? <p>No posts found.</p> : (
        <div className="grid">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <p className="small">{post.date} - {post.published ? "Published" : "Draft"}</p>
              <h3>{post.title}</h3>
              <p><code>{post.slug}</code></p>
              <form action={deleteNews.bind(null, post.id)}><button className="btn ghost" type="submit">Delete</button></form>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
