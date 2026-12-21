"use client";

import { useState } from "react";
import { saveFilmAndArtsItem } from "@/app/admin/film-and-arts/actions";
import { uploadCloudinaryImage } from "@/lib/cloudinary-client";

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export default function FilmAndArtsUploader() {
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
      setError("Choose a photo.");
      setBusy(false);
      return;
    }
    if (!imageTypes.has(file.type)) {
      setError("Choose a JPEG, PNG, or WebP image.");
      setBusy(false);
      return;
    }

    try {
      setStatus("Uploading photo...");
      const uploaded = await uploadCloudinaryImage(file, "film-and-arts");
      setStatus("Saving Film and Arts item...");
      await saveFilmAndArtsItem({
        src: uploaded.secure_url,
        publicId: uploaded.public_id,
        caption: String(data.get("caption") || ""),
        linkUrl: String(data.get("linkUrl") || ""),
        linkLabel: String(data.get("linkLabel") || ""),
      });
      form.reset();
      setStatus("Film and Arts item created.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Could not create the Film and Arts item.");
      setStatus("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={upload}>
      <div className="field"><label htmlFor="arts-image">Photo</label><input id="arts-image" name="image" type="file" accept="image/jpeg,image/png,image/webp" required /></div>
      <div className="field"><label htmlFor="arts-caption">Caption / title</label><input id="arts-caption" name="caption" required /></div>
      <div className="field"><label htmlFor="arts-link">YouTube or social media link</label><input id="arts-link" name="linkUrl" type="url" placeholder="https://..." required /></div>
      <div className="field"><label htmlFor="arts-link-label">Button text (optional)</label><input id="arts-link-label" name="linkLabel" placeholder="Watch on YouTube" /></div>
      {error && <p className="err">{error}</p>}
      {status && <p>{status}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Uploading..." : "Add Film and Arts item"}</button>
    </form>
  );
}
