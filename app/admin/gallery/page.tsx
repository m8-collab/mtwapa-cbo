"use client";

import { useEffect, useState } from "react";
import GalleryUploader from "@/components/GalleryUploader";
import { sportsAlbumLabel } from "@/lib/sports";

type Photo = { id: string; src: string; alt: string; caption: string; category: string; cloudinary_public_id: string | null };

export default function AdminGallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [error, setError] = useState("");

  async function load() {
    const response = await fetch("/api/admin/gallery");
    if (response.ok) setPhotos(await response.json());
    else setError("Could not load gallery photos.");
  }

  useEffect(() => { load(); }, []);

  async function remove(photo: Photo) {
    const response = await fetch("/api/admin/gallery", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: photo.id, publicId: photo.cloudinary_public_id }),
    });
    if (response.ok) load();
    else setError("Could not delete photo.");
  }

  return (
    <section>
      <h2>Upload photo</h2>
      <p>Choose an album to file the photo in its own folder. Sports photos will appear in that album on the Gallery page.</p>
      <GalleryUploader />
      <h2 style={{ marginTop: "3rem" }}>Gallery photos</h2>
      {error && <p className="err">{error}</p>}
      {!photos.length ? <p>No database photos yet.</p> : (
        <div className="photos">
          {photos.map((photo) => (
            <figure key={photo.id}>
              <img src={photo.src} alt={photo.alt} />
              <p>{sportsAlbumLabel(photo.category || "community")}</p>
              <figcaption>{photo.caption}</figcaption>
              <button className="btn ghost" style={{ margin: "0 1rem 1rem" }} type="button" onClick={() => remove(photo)}>Delete</button>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
