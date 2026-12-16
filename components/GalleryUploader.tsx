"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { sportsAlbums } from "@/lib/sports";

type Props = { onUploaded: () => Promise<void> };

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const videoTypes = new Set(["video/mp4", "video/webm", "video/quicktime"]);

export default function GalleryUploader({ onUploaded }: Props) {
  const [caption, setCaption] = useState("");
  const [alt, setAlt] = useState("");
  const [category, setCategory] = useState("community");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = event.currentTarget;
    const fileInput = form.elements.namedItem("media") as HTMLInputElement;
    const file = fileInput.files?.[0];
    if (!file || !caption.trim()) {
      setError("Choose a photo or video and enter a caption.");
      setBusy(false);
      return;
    }

    try {
      const isImage = imageTypes.has(file.type);
      const isVideo = videoTypes.has(file.type);
      if (!isImage && !isVideo) {
        throw new Error("Choose a JPEG, PNG, or WebP image, or an MP4, WebM, or QuickTime video.");
      }

      let saveBody: Record<string, string>;
      if (isImage) {
        const signatureResponse = await fetch("/api/cloudinary/signature", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ category }),
        });
        if (!signatureResponse.ok) throw new Error("Could not authorize image upload.");
        const signature = await signatureResponse.json();

        const uploadData = new FormData();
        uploadData.append("file", file);
        uploadData.append("timestamp", String(signature.timestamp));
        uploadData.append("folder", signature.folder);
        uploadData.append("api_key", signature.apiKey);
        uploadData.append("signature", signature.signature);

        const uploadResponse = await fetch(
          `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
          { method: "POST", body: uploadData },
        );
        if (!uploadResponse.ok) throw new Error("Cloudinary rejected the image upload.");
        const uploaded = await uploadResponse.json();
        saveBody = {
          mediaType: "image",
          category,
          src: uploaded.secure_url,
          alt: alt.trim() || caption.trim(),
          caption: caption.trim(),
          publicId: uploaded.public_id,
        };
      } else {
        const supabase = createClient();
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120) || "video";
        const storagePath = `gallery/${crypto.randomUUID()}-${safeName}`;
        const { error: storageError } = await supabase.storage
          .from("gallery-videos")
          .upload(storagePath, file, { contentType: file.type, upsert: false });
        if (storageError) throw new Error(`Supabase could not upload the video: ${storageError.message}`);

        saveBody = {
          mediaType: "video",
          category,
          storagePath,
          alt: alt.trim() || caption.trim(),
          caption: caption.trim(),
        };
      }

      const saveResponse = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(saveBody),
      });
      if (!saveResponse.ok) {
        const result = await saveResponse.json().catch(() => null);
        const message = typeof result?.error === "string" ? result.error : "The media record could not be saved.";
        if (isVideo) {
          const supabase = createClient();
          const { error: cleanupError } = await supabase.storage
            .from("gallery-videos")
            .remove([saveBody.storagePath]);
          if (cleanupError) {
            throw new Error(`${message} The uploaded video could not be removed: ${cleanupError.message}`);
          }
        }
        throw new Error(message);
      }
      setCaption("");
      setAlt("");
      setCategory("community");
      form.reset();
      await onUploaded();
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={upload}>
      <p>Images are stored in Cloudinary; videos are stored in Supabase.</p>
      <div className="field"><label htmlFor="media">Photo or video</label><input id="media" name="media" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime" required /></div>
      <div className="field">
        <label htmlFor="category">Gallery album</label>
        <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="community">Community gallery</option>
          {sportsAlbums.map((album) => <option key={album.id} value={album.id}>{album.label}</option>)}
        </select>
      </div>
      <div className="field"><label htmlFor="caption">Caption</label><input id="caption" value={caption} onChange={(event) => setCaption(event.target.value)} required /></div>
      <div className="field"><label htmlFor="alt">Accessible description</label><input id="alt" value={alt} onChange={(event) => setAlt(event.target.value)} /></div>
      {error && <p className="err">{error}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Uploading..." : "Upload media"}</button>
    </form>
  );
}
