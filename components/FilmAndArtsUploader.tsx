"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveFilmAndArtsItem } from "@/app/admin/film-and-arts/actions";
import { uploadCloudinaryImage } from "@/lib/cloudinary-client";

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const captionStarts = ["Community story", "Creative moments", "Mtwapa highlights", "Behind the scenes", "Youth in focus"];
const captionEnds = ["from Mtwapa", "through Film and Arts", "in the community", "with our creative team", "on the coast"];

function generatedCaption(fileName?: string) {
  const cleanName = fileName?.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  const start = captionStarts[Math.floor(Math.random() * captionStarts.length)];
  const end = captionEnds[Math.floor(Math.random() * captionEnds.length)];
  return cleanName ? `${start}: ${cleanName} ${end}` : `${start} ${end}`;
}

function generatedVideoCaption(linkUrl: string) {
  try {
    const host = new URL(linkUrl).hostname.replace(/^www\./, "").split(".")[0];
    const platform = host.charAt(0).toUpperCase() + host.slice(1);
    return `${platform} ${captionEnds[Math.floor(Math.random() * captionEnds.length)]}`;
  } catch {
    return generatedCaption();
  }
}

export default function FilmAndArtsUploader() {
  const [mode, setMode] = useState<"photos" | "video">("photos");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const router = useRouter();

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const linkUrl = String(data.get("linkUrl") || "").trim();
    const linkLabel = String(data.get("linkLabel") || "").trim();

    try {
      if (mode === "video") {
        if (!linkUrl) throw new Error("Enter a video link.");
        setStatus("Saving video link...");
        await saveFilmAndArtsItem({
          caption: generatedVideoCaption(linkUrl),
          linkUrl,
          linkLabel: linkLabel || "Watch video",
        });
        form.reset();
        setStatus("Video link added.");
        router.refresh();
        return;
      }

      const files = (data.getAll("images") as File[]).filter((file) => file.size);
      if (!files.length) throw new Error("Choose one or more photos.");
      if (!linkUrl) throw new Error("Enter a YouTube or social media link.");

      const failed: string[] = [];
      let savedCount = 0;
      for (const [index, file] of files.entries()) {
        setStatus(`Uploading photo ${index + 1} of ${files.length}...`);
        if (!imageTypes.has(file.type)) {
          failed.push(`${file.name}: unsupported image type`);
          continue;
        }

        try {
          const uploaded = await uploadCloudinaryImage(file, "film-and-arts");
          await saveFilmAndArtsItem({
            src: uploaded.secure_url,
            publicId: uploaded.public_id,
            caption: generatedCaption(file.name),
            linkUrl,
            linkLabel: linkLabel || "View content",
          });
          savedCount += 1;
        } catch (fileError) {
          failed.push(`${file.name}: ${fileError instanceof Error ? fileError.message : "Upload failed"}`);
        }
      }

      form.reset();
      router.refresh();
      setStatus(savedCount ? `${savedCount} photo${savedCount === 1 ? "" : "s"} added.` : "");
      if (failed.length) setError(`Some photos could not be added: ${failed.join("; ")}`);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Could not add the Film and Arts item.");
      setStatus("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={upload}>
      <div className="admin-upload-modes" role="group" aria-label="Film and Arts item type">
        <button type="button" className={mode === "photos" ? "active" : ""} onClick={() => setMode("photos")} aria-pressed={mode === "photos"}>Upload photos</button>
        <button type="button" className={mode === "video" ? "active" : ""} onClick={() => setMode("video")} aria-pressed={mode === "video"}>Add video link</button>
      </div>

      {mode === "photos" ? (
        <>
          <div className="field"><label htmlFor="arts-images">Photos</label><input id="arts-images" name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple required /></div>
          <div className="field"><label htmlFor="arts-link">YouTube or social media link</label><input id="arts-link" name="linkUrl" type="url" placeholder="https://..." required /></div>
        </>
      ) : (
        <div className="field"><label htmlFor="arts-video">Video link</label><input id="arts-video" name="linkUrl" type="url" placeholder="https://youtube.com/..." required /></div>
      )}
      <div className="field"><label htmlFor="arts-link-label">Button text (optional)</label><input id="arts-link-label" name="linkLabel" placeholder={mode === "video" ? "Watch video" : "View content"} /></div>
      {error && <p className="err" role="alert">{error}</p>}
      {status && <p role="status">{status}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Adding..." : mode === "photos" ? "Add photos" : "Add video link"}</button>
    </form>
  );
}
