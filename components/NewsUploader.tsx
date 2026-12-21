"use client";

import { useState } from "react";
import { saveNews } from "@/app/admin/news/actions";
import { uploadCloudinaryImage } from "@/lib/cloudinary-client";

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export default function NewsUploader() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("image");
    if (!(file instanceof File) || !file.size) {
      setError("Choose a news image.");
      setBusy(false);
      return;
    }
    if (!imageTypes.has(file.type)) {
      setError("Choose a JPEG, PNG, or WebP image.");
      setBusy(false);
      return;
    }

    try {
      setStatus("Uploading image...");
      const uploaded = await uploadCloudinaryImage(file, "news");
      setStatus("Saving news post...");
      await saveNews({
        title: String(data.get("title") || ""),
        slug: String(data.get("slug") || ""),
        excerpt: String(data.get("excerpt") || ""),
        date: String(data.get("date") || ""),
        body: String(data.get("body") || "").split("\n").map((line) => line.trim()).filter(Boolean),
        imageUrl: uploaded.secure_url,
        imagePublicId: uploaded.public_id,
        published: data.get("published") === "on",
      });
      form.reset();
      setStatus("News post created.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Could not create the news post.");
      setStatus("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={upload}>
      <div className="field"><label htmlFor="news-image">News image</label><input id="news-image" name="image" type="file" accept="image/jpeg,image/png,image/webp" required /></div>
      <div className="field"><label htmlFor="news-title">Title</label><input id="news-title" name="title" required /></div>
      <div className="field"><label htmlFor="news-slug">Slug</label><input id="news-slug" name="slug" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="community-update-2026" required /></div>
      <div className="field"><label htmlFor="news-excerpt">Summary</label><textarea id="news-excerpt" name="excerpt" rows={3} required /></div>
      <div className="field"><label htmlFor="news-date">Date</label><input id="news-date" name="date" placeholder="December 2026" required /></div>
      <div className="field"><label htmlFor="news-body">Post paragraphs</label><textarea id="news-body" name="body" rows={8} placeholder={"First paragraph.\n\nSecond paragraph."} required /></div>
      <div className="field"><label><input type="checkbox" name="published" /> Publish immediately</label></div>
      {error && <p className="err">{error}</p>}
      {status && <p>{status}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Uploading..." : "Create post"}</button>
    </form>
  );
}
