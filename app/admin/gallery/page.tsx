"use client";

import { useEffect, useState } from "react";
import GalleryUploader from "@/components/GalleryUploader";
import { sportsAlbumLabel } from "@/lib/sports";

type Photo = { id: string; src: string; alt: string; caption: string; category: string; cloudinary_public_id: string | null };
type Video = { id: string; src: string; alt: string; caption: string; category: string; storage_path: string };

export default function AdminGallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      const response = await fetch("/api/admin/gallery");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load gallery media.");
      setPhotos(result.photos);
      setVideos(result.videos);
      setError("");
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load gallery media.");
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(mediaType: "image" | "video", id: string, publicId?: string | null) {
    try {
      const response = await fetch("/api/admin/gallery", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          mediaType,
          ...(mediaType === "image" ? { publicId } : {}),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not delete gallery media.");
      await load();
    } catch (removeError) {
      setError(removeError instanceof Error ? removeError.message : "Could not delete gallery media.");
    }
  }

  return (
    <section>
      <h2>Upload gallery media</h2>
      <p>Choose an album to file your media in. Sports media will appear in that album on the Gallery page.</p>
      <GalleryUploader onUploaded={load} />
      <h2 style={{ marginTop: "3rem" }}>Gallery photos</h2>
      {error && <p className="err">{error}</p>}
      {!photos.length ? <p>No database photos yet.</p> : (
        <div className="photos">
          {photos.map((photo) => (
            <figure key={photo.id}>
              <img src={photo.src} alt={photo.alt} />
              <p>{sportsAlbumLabel(photo.category || "community")}</p>
              <figcaption>{photo.caption}</figcaption>
              <button className="btn ghost" style={{ margin: "0 1rem 1rem" }} type="button" onClick={() => remove("image", photo.id, photo.cloudinary_public_id)}>Delete</button>
            </figure>
          ))}
        </div>
      )}
      <h2 style={{ marginTop: "3rem" }}>Gallery videos</h2>
      {!videos.length ? <p>No database videos yet.</p> : (
        <div className="photos">
          {videos.map((video) => (
            <figure key={video.id}>
              <video src={video.src} aria-label={video.alt} controls preload="metadata" />
              <p>{sportsAlbumLabel(video.category || "community")}</p>
              <figcaption>{video.caption}</figcaption>
              <button className="btn ghost" style={{ margin: "0 1rem 1rem" }} type="button" onClick={() => remove("video", video.id)}>Delete</button>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
