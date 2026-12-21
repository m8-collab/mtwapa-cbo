import { sportsAlbumLabel } from "@/lib/sports";

const communityCaptions = [
  "A community moment with Mtwapa Premier CBO",
  "Together for a stronger Mtwapa community",
  "Mtwapa Premier CBO community highlights",
];

const categoryCaptions: Record<string, string[]> = {
  "senior-league-18-plus": [
    "Senior League action on the field",
    "Mtwapa Premier League team spirit",
    "Grassroots football in Mtwapa",
  ],
  "junior-league-u17-u14": [
    "Junior League players developing their talent",
    "Young footballers learning together",
    "Junior League action and teamwork",
  ],
  "ladies-league": [
    "Ladies League players building confidence",
    "Women footballers playing with team spirit",
    "Ladies League action in Mtwapa",
  ],
  "beach-soccer-tournaments": [
    "Beach Soccer tournament excitement",
    "Community football by the beach",
    "Beach Soccer team action",
  ],
  "7-a-side-turf-tournaments": [
    "7-a-side tournament action",
    "Fast-paced football on the turf",
    "Turf tournament team spirit",
  ],
};

export function createGalleryMediaText(category: string) {
  const label = sportsAlbumLabel(category);
  const captions = category === "community"
    ? communityCaptions
    : categoryCaptions[category] ?? [`${label} community highlights`];
  const caption = captions[Math.floor(Math.random() * captions.length)];

  const alt = category === "community"
    ? "Mtwapa Premier CBO community members gathered for a programme or event"
    : category === "ladies-league"
      ? "Women football players from the Mtwapa Premier CBO Ladies League"
      : category === "junior-league-u17-u14"
        ? "Young football players from the Mtwapa Premier CBO Junior League"
        : category === "senior-league-18-plus"
          ? "Adult football players from the Mtwapa Premier CBO Senior League"
          : `Mtwapa Premier CBO ${label} participants`;

  return { caption, alt };
}
