export const sportsAlbums = [
  {
    id: "senior-league-18-plus",
    label: "Senior League (18+) - Mtwapa Premier League",
    title: "Mtwapa Premier League",
    description: "The senior league for players aged 18 and over is called the Mtwapa Premier League.",
    detail: "Our senior competition brings adult teams together for grassroots football across Mtwapa and Kilifi. The Mtwapa Premier League has grown from a single-ground competition in 2022 to matches across multiple local fields.",
    coverImage: "/images/sports.jpg",
    coverAlt: "A local football team lined up before a match",
  },
  {
    id: "junior-league-u17-u14",
    label: "Junior League U17/U14",
    title: "Junior League U17/U14",
    description: "Youth football for under-17 and under-14 players.",
    detail: "The junior league gives U17 and U14 players a place to develop their football, teamwork and confidence through organised play.",
    coverImage: "/images/pillars/sports/junior-league-u17-u14/WhatsApp Image 2026-12-02 at 1.15.57 PM.jpeg",
    coverAlt: "Junior football players and their coach at the field",
  },
  {
    id: "ladies-league",
    label: "Ladies League",
    title: "Ladies League",
    description: "Football opportunities for women and girls in the community.",
    detail: "The Ladies League creates more opportunities for women and girls to take part in football, build confidence and grow together as a team.",
    coverImage: "/images/WhatsApp Image 2026-12-01 at 12.14.11 AM (3).jpeg",
    coverAlt: "Women taking part in a Mtwapa Premier CBO community gathering",
  },
  {
    id: "beach-soccer-tournaments",
    label: "Beach Soccer Tournaments",
    title: "Beach Soccer Tournaments",
    description: "Community beach soccer tournaments.",
    detail: "Our beach soccer tournaments bring the community together for football in a beach setting. Check back for event photos and videos.",
    coverImage: "/images/sports.jpg",
    coverAlt: "A local grassroots football team",
  },
  {
    id: "7-a-side-turf-tournaments",
    label: "7-a-side Turf Tournaments",
    title: "7-a-side Turf Tournaments",
    description: "Fast-paced 7-a-side football on local turf pitches.",
    detail: "Small-sided 7-a-side tournaments bring fast-paced football to local turf pitches, giving teams another way to compete and connect.",
    coverImage: "/images/mtepeni.jpg",
    coverAlt: "A local football team posed together",
  },
] as const;

export type SportsAlbumId = (typeof sportsAlbums)[number]["id"];

export function isSportsAlbumId(value: unknown): value is SportsAlbumId {
  return sportsAlbums.some((album) => album.id === value);
}

export function sportsAlbumIdFromPublicId(publicId: string | null | undefined) {
  if (!publicId) return undefined;
  return sportsAlbums.find((album) => publicId.startsWith(`mtwapa-cbo/gallery/sports/${album.id}/`))?.id;
}

export function sportsAlbumLabel(category: string) {
  return sportsAlbums.find((album) => album.id === category)?.label ?? category;
}
