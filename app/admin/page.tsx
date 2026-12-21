import Link from "next/link";

export default function AdminDashboard() {
  return (
    <section>
      <div className="grid">
        <article className="card"><h2>News</h2><p>Create, publish and remove website news posts.</p><Link className="btn" href="/admin/news">Manage news</Link></article>
        <article className="card"><h2>Gallery</h2><p>Upload and organize community photos.</p><Link className="btn" href="/admin/gallery">Manage gallery</Link></article>
        <article className="card"><h2>Film and Arts</h2><p>Add photos with YouTube or social media links.</p><Link className="btn" href="/admin/film-and-arts">Manage Film and Arts</Link></article>
      </div>
    </section>
  );
}
