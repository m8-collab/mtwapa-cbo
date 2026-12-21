"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { sportsAlbums } from "@/lib/sports";
import { createGalleryMediaText } from "@/lib/gallery";

type Props = { onUploaded: () => Promise<void> };

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const videoTypes = new Set(["video/mp4", "video/webm", "video/quicktime"]);

type CloudinarySignature = {
  timestamp: number;
  folder: string;
  signature: string;
  cloudName: string;
  apiKey: string;
};

type CloudinaryUpload = {
  secure_url: string;
  public_id: string;
};

export default function GalleryUploader({ onUploaded }: Props) {
  const [category, setCategory] = useState("community");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState("");

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setProgress("");
    const form = event.currentTarget;
    const fileInput = form.elements.namedItem("media") as HTMLInputElement;
    const files = Array.from(fileInput.files ?? []);
    if (!files.length) {
      setError("Choose one or more photos or videos.");
      setBusy(false);
      return;
    }

    try {
      let signature: CloudinarySignature | null = null;
      const failed: string[] = [];
      let uploadedCount = 0;

      for (const [index, file] of files.entries()) {
        setProgress(`Uploading ${index + 1} of ${files.length}...`);
        const isImage = imageTypes.has(file.type);
        const isVideo = videoTypes.has(file.type);
        if (!isImage && !isVideo) {
          failed.push(`${file.name}: unsupported file type`);
          continue;
        }

        try {
          let saveBody: Record<string, string>;
          if (isImage) {
            if (!signature) {
              const signatureResponse = await fetch("/api/cloudinary/signature", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ category }),
              });
              if (!signatureResponse.ok) throw new Error("Could not authorize image upload.");
              signature = await signatureResponse.json();
            }
            const uploadSignature = signature;
            if (!uploadSignature) throw new Error("Could not authorize image upload.");

            const uploadData = new FormData();
            uploadData.append("file", file);
            uploadData.append("timestamp", String(uploadSignature.timestamp));
            uploadData.append("folder", uploadSignature.folder);
            uploadData.append("api_key", uploadSignature.apiKey);
            uploadData.append("signature", uploadSignature.signature);

            const uploadResponse = await fetch(
              `https://api.cloudinary.com/v1_1/${uploadSignature.cloudName}/image/upload`,
              { method: "POST", body: uploadData },
            );
            const uploadResult: unknown = await uploadResponse.json();
            if (!uploadResponse.ok) {
              const cloudinaryError =
                typeof uploadResult === "object" &&
                uploadResult !== null &&
                "error" in uploadResult &&
                typeof uploadResult.error === "object" &&
                uploadResult.error !== null &&
                "message" in uploadResult.error &&
                typeof uploadResult.error.message === "string"
                  ? uploadResult.error.message
                  : "Cloudinary rejected the image upload.";
              throw new Error(cloudinaryError);
            }
            if (
              typeof uploadResult !== "object" ||
              uploadResult === null ||
              !("secure_url" in uploadResult) ||
              typeof uploadResult.secure_url !== "string" ||
              !("public_id" in uploadResult) ||
              typeof uploadResult.public_id !== "string"
            ) {
              throw new Error("Cloudinary returned an invalid image upload response.");
            }
            const uploaded: CloudinaryUpload = {
              secure_url: uploadResult.secure_url,
              public_id: uploadResult.public_id,
            };
            const mediaText = createGalleryMediaText(category);
            saveBody = {
              mediaType: "image",
              category,
              src: uploaded.secure_url,
              alt: mediaText.alt,
              caption: mediaText.caption,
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

            const mediaText = createGalleryMediaText(category);
            saveBody = {
              mediaType: "video",
              category,
              storagePath,
              alt: mediaText.alt,
              caption: mediaText.caption,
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
          uploadedCount += 1;
        } catch (fileError) {
          failed.push(`${file.name}: ${fileError instanceof Error ? fileError.message : "Upload failed"}`);
        }
      }

      await onUploaded();
      setCategory("community");
      form.reset();
      setProgress(uploadedCount ? `${uploadedCount} file${uploadedCount === 1 ? "" : "s"} uploaded.` : "");
      if (failed.length) setError(`Some files could not be uploaded: ${failed.join("; ")}`);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={upload}>
      <p>Images are stored in Cloudinary; videos are stored in Supabase.</p>
      <div className="field"><label htmlFor="media">Photos or videos</label><input id="media" name="media" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime" multiple required /></div>
      <div className="field">
        <label htmlFor="category">Gallery album</label>
        <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="community">Community gallery</option>
          {sportsAlbums.map((album) => <option key={album.id} value={album.id}>{album.label}</option>)}
        </select>
      </div>
      <p>Captions and accessible descriptions are created automatically.</p>
      {error && <p className="err">{error}</p>}
      {progress && <p>{progress}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Uploading..." : "Upload media"}</button>
    </form>
  );
}
