import type { Metadata } from "next";
import Link from "next/link";
import { getGalleryPhotos, getGalleryVideos } from "@/lib/cms";
import { sportsAlbums } from "@/lib/sports";
import { juniorLeaguePhotos } from "@/lib/site";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";

export const metadata: Metadata = { title: "Gallery", description: "Photos from the Mtwapa Premier League and our community programs." };
export const dynamic = "force-dynamic";

export default async function Gallery() {
  const [gallery, videos] = await Promise.all([getGalleryPhotos(), getGalleryVideos()]);
  const sportsPhotos = (category: string) => [
    ...(category === "junior-league-u17-u14"
      ? juniorLeaguePhotos.map((photo) => ({ ...photo, caption: "Junior League U17/U14" }))
      : []),
    ...gallery.filter((photo) => photo.category === category),
  ];
  const sportsVideos = (category: string) => videos.filter((video) => video.category === category);

  return (
    <>
      <PageHead title="Gallery" intro="Browse sports albums, league photos and moments from our community." />
      <section className="section">
        <div className="wrap">
          <section id="sports-albums" aria-labelledby="sports-albums-heading">
            <h2 id="sports-albums-heading">Sports photo albums</h2>
            <p>Each album has its own photo folder. Swipe or scroll sideways within an album to view its photos.</p>
            <div className="sports-albums">
              {sportsAlbums.map((album) => {
                const photos = sportsPhotos(album.id);
                return (
                  <section className="sports-album" key={album.id} aria-labelledby={`${album.id}-heading`}>
                    <div className="sports-album-heading">
                      <div>
                        <h3 id={`${album.id}-heading`}>{album.title}</h3>
                        <p>{album.description}</p>
                      </div>
                      <span>{album.label}</span>
                    </div>
                    {photos.length || sportsVideos(album.id).length ? (
                      <div className="sports-photo-rail" role="region" aria-label={`${album.title} media`} tabIndex={0}>
                        {photos.map((photo) => {
                          const photoUrl = /^https?:\/\//i.test(photo.src)
                            ? photo.src
                            : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${photo.src}`;
                          return (
                            <figure className="sports-photo-card" key={`${album.id}-${photo.src}`}>
                              <a href={photoUrl} target="_blank" rel="noreferrer" aria-label={`Open photo: ${photo.caption}`}>
                                <Photo src={photo.src} alt={photo.alt} w={420} h={260} />
                              </a>
                              <figcaption>{photo.caption}</figcaption>
                            </figure>
                          );
                        })}
                        {sportsVideos(album.id).map((video) => (
                          <figure className="sports-photo-card" key={video.id}>
                            <video src={video.src} aria-label={video.alt} controls preload="metadata" playsInline />
                            <figcaption>{video.caption}</figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : (
                      <p className="sports-empty">No photos in this album yet. An authorized site admin can add them from the Gallery admin page.</p>
                    )}
                  </section>
                );
              })}
            </div>
            <details className="sports-upload-guide">
              <summary>How to upload sports photos</summary>
              <ol>
                <li>Sign in with an authorized admin account and open <Link href="/admin/gallery">Manage gallery</Link>.</li>
                <li>Select the photo or video and choose its sports album.</li>
                <li>Add a caption and accessible description, then select Upload media.</li>
              </ol>
              <p>Images are stored in Cloudinary and videos in Supabase Storage.</p>
            </details>
          </section>

          <section className="community-gallery" aria-labelledby="community-gallery-heading">
            <h2 id="community-gallery-heading">Community photos</h2>
            <div className="photos">
              {gallery.filter((photo) => !photo.category || photo.category === "community").map((photo) => {
                const photoUrl = /^https?:\/\//i.test(photo.src) ? photo.src : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${photo.src}`;
                return (<figure key={photo.src}><a href={photoUrl} target="_blank" rel="noreferrer" aria-label={`Open photo: ${photo.caption}`}><Photo src={photo.src} alt={photo.alt} w={330} h={200} /></a><figcaption>{photo.caption}</figcaption></figure>);
              })}
              {videos.filter((video) => video.category === "community").map((video) => (
                <figure key={video.id}>
                  <video src={video.src} aria-label={video.alt} controls preload="metadata" playsInline />
                  <figcaption>{video.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
