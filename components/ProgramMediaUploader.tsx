"use client";

import { useState } from "react";
import { programs } from "@/lib/site";
import { uploadCloudinaryImage } from "@/lib/cloudinary-client";
import { saveProgramMedia } from "@/app/admin/program-media/actions";

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export default function ProgramMediaUploader() {
  const [mediaType, setMediaType] = useState<"photo" | "video_link">("photo");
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
    const category = String(data.get("category") || "");
    const title = String(data.get("title") || "");

    try {
      if (!category || !title.trim()) throw new Error("Choose a category and enter a title.");
      let src = "";
      let publicId = "";
      if (mediaType === "photo") {
        const file = data.get("image");
        if (!(file instanceof File) || !file.size) throw new Error("Choose a photo.");
        if (!imageTypes.has(file.type)) throw new Error("Choose a JPEG, PNG, or WebP image.");
        setStatus("Uploading photo...");
        const uploaded = await uploadCloudinaryImage(file, "program-media");
        src = uploaded.secure_url;
        publicId = uploaded.public_id;
      }

      setStatus("Saving media...");
      await saveProgramMedia({
        category,
        mediaType,
        title,
        src,
        publicId,
        linkUrl: String(data.get("linkUrl") || ""),
        linkLabel: String(data.get("linkLabel") || ""),
      });
      form.reset();
      setMediaType("photo");
      setStatus("Media added.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Could not add media.");
      setStatus("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={upload}>
      <div className="field">
        <label htmlFor="program-category">What We Do category</label>
        <select id="program-category" name="category" required>
          {programs.map((program) => <option key={program.slug} value={program.slug}>{program.title}</option>)}
        </select>
      </div>
      <fieldset className="field">
        <legend>Media type</legend>
        <label><input type="radio" name="mediaType" value="photo" checked={mediaType === "photo"} onChange={() => setMediaType("photo")} /> Photo</label>
        <label><input type="radio" name="mediaType" value="video_link" checked={mediaType === "video_link"} onChange={() => setMediaType("video_link")} /> YouTube or social media link</label>
      </fieldset>
      <div className="field"><label htmlFor="program-media-title">Title or caption</label><input id="program-media-title" name="title" required /></div>
      {mediaType === "photo" ? (
        <div className="field"><label htmlFor="program-media-photo">Photo</label><input id="program-media-photo" name="image" type="file" accept="image/jpeg,image/png,image/webp" required /></div>
      ) : (
        <>
          <div className="field"><label htmlFor="program-media-link">YouTube or social media URL</label><input id="program-media-link" name="linkUrl" type="url" placeholder="https://..." required /></div>
          <div className="field"><label htmlFor="program-media-link-label">Button text (optional)</label><input id="program-media-link-label" name="linkLabel" placeholder="Watch video" /></div>
        </>
      )}
      {error && <p className="err">{error}</p>}
      {status && <p>{status}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Uploading..." : "Add media"}</button>
    </form>
  );
}
