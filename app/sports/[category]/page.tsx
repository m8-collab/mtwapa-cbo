import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import { getGalleryPhotos, getGalleryVideos } from "@/lib/cms";
import { juniorLeaguePhotos } from "@/lib/site";
import { sportsAlbums } from "@/lib/sports";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const album = sportsAlbums.find((item) => item.id === category);
  return {
    title: album?.title ?? "Sports category",
    description: album?.description,
  };
}

export default async function SportsCategoryPage({ params }: Props) {
  const { category } = await params;
  const albumIndex = sportsAlbums.findIndex((item) => item.id === category);
  const album = sportsAlbums[albumIndex];
  if (!album) notFound();

  const [gallery, videos] = await Promise.all([getGalleryPhotos(), getGalleryVideos()]);
  const photos = [
    ...(album.id === "junior-league-u17-u14"
      ? juniorLeaguePhotos.map((photo) => ({ ...photo, caption: album.title }))
      : []),
    ...gallery.filter((photo) => photo.category === album.id),
  ];
  const categoryVideos = videos.filter((video) => video.category === album.id);
  const cover = photos[0] ?? { src: album.coverImage, alt: album.coverAlt };
  const previousAlbum = sportsAlbums[(albumIndex - 1 + sportsAlbums.length) % sportsAlbums.length];
  const nextAlbum = sportsAlbums[(albumIndex + 1) % sportsAlbums.length];

  return (
    <>
      <PageHead title={album.title} intro={album.description} />
      <section className="section">
        <div className="wrap">
          <div className="sports-detail-intro">
            <Photo className="sports-detail-cover" src={cover.src} alt={cover.alt} w={900} h={560} />
            <div>
              <p className="eyebrow">{album.label}</p>
              <h2>About this category</h2>
              <p>{album.detail}</p>
              <Link href="/gallery#sports-albums" className="more">All sports categories &rarr;</Link>
            </div>
          </div>

          <section className="sports-detail-media" aria-labelledby="sports-detail-media-heading">
            <h2 id="sports-detail-media-heading">{album.title} photos and videos</h2>
            {photos.length || categoryVideos.length ? (
              <div className="sports-photo-rail" role="region" aria-label={`${album.title} photos and videos`} tabIndex={0}>
                {photos.map((photo) => (
                  <figure className="sports-photo-card" key={photo.src}>
                    <a
                      href={/^https?:\/\//i.test(photo.src) ? photo.src : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${photo.src}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open photo: ${photo.caption}`}
                    >
                      <Photo src={photo.src} alt={photo.alt} w={420} h={260} />
                    </a>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
                {categoryVideos.map((video) => (
                  <figure className="sports-photo-card" key={video.id}>
                    <video src={video.src} aria-label={video.alt} controls preload="metadata" playsInline />
                    <figcaption>{video.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <p className="sports-empty">
                There are no photos or videos in this category yet. Check back soon or ask an authorized admin to add some.
              </p>
            )}
          </section>

          <nav className="sports-category-navigation" aria-label="Other sports categories">
            <Link href={`/sports/${previousAlbum.id}`}>&larr; {previousAlbum.title}</Link>
            <Link href={`/sports/${nextAlbum.id}`}>{nextAlbum.title} &rarr;</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
