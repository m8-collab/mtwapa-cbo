export const sportsAlbums = [
  {
    id: "senior-league-18-plus",
    label: "Senior League (18+) - Mtwapa Premier League",
    title: "Mtwapa Premier League",
    description: "The senior league for players aged 18 and over is called the Mtwapa Premier League.",
  },
  {
    id: "junior-league-u17-u14",
    label: "Junior League U17/U14",
    title: "Junior League U17/U14",
    description: "Youth football for under-17 and under-14 players.",
  },
  {
    id: "ladies-league",
    label: "Ladies League",
    title: "Ladies League",
    description: "Football opportunities for women and girls in the community.",
  },
  {
    id: "beach-soccer-tournaments",
    label: "Beach Soccer Tournaments",
    title: "Beach Soccer Tournaments",
    description: "Community beach soccer tournaments.",
  },
  {
    id: "7-a-side-turf-tournaments",
    label: "7-a-side Turf Tournaments",
    title: "7-a-side Turf Tournaments",
    description: "Fast-paced 7-a-side football on local turf pitches.",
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
