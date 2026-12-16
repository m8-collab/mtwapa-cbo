import Link from "next/link";
import Photo from "@/components/Photo";
import { sportsAlbums } from "@/lib/sports";

type Props = {
  getCover?: (category: (typeof sportsAlbums)[number]) => { src: string; alt: string } | undefined;
};

export default function SportsCategoryRail({ getCover }: Props) {
  return (
    <>
      <div className="sports-category-rail" role="region" aria-label="Sports categories. Scroll horizontally to explore." tabIndex={0}>
        {sportsAlbums.map((album) => {
          const cover = getCover?.(album);
          return (
            <Link className="sports-category-card" href={`/sports/${album.id}`} key={album.id}>
              <Photo
                className="sports-category-image"
                src={cover?.src ?? album.coverImage}
                alt={cover?.alt ?? album.coverAlt}
                w={480}
                h={300}
              />
              <span className="sports-category-copy">
                <span>{album.label}</span>
                <strong>{album.title}</strong>
                <span>Explore details and media <span aria-hidden="true">&rarr;</span></span>
              </span>
            </Link>
          );
        })}
      </div>
      <p className="sports-category-hint">Swipe or scroll sideways to explore every category.</p>
    </>
  );
}
