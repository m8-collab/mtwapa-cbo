// Edit this file to change content. Every page reads from it.
export const site = {
  name: "Mtwapa Premier CBO",
  tagline: "Empowering Youth, Strengthening Community",
  description: "Mtwapa Premier CBO is a youth-led community organization in Mtwapa, Kilifi County, creating opportunities through education, mentorship, creative arts, sports, enterprise and community development.",
  email: "mtwapapremiercbo@gmail.com",
  phones: ["+254 799 669040", "+254 722 370130", "+254 711 413416"],
  whatsapp: "254799669040",
  location: "Mtwapa, Kilifi County, Kenya",
  paybill: "111999",
  account: "344166",
  bank: "", // optional: add bank name and account to show it on the Donate page
  facebookName: "Mtwapa Premier",
  facebookUrl: "", // paste the Facebook page link to make it clickable
  leagueUrl: "https://mtwapapremierleague.com/",
  registerUrl: "", // paste a Google Form link for team/player registration
  formEndpoint: "", // paste a Formspree or Web3Forms URL to enable the contact form
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "") + (process.env.NEXT_PUBLIC_BASE_PATH || "");
export const waLink = (msg: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export type Program = { slug: string; title: string; tag: string; short: string; intro: string; activities: string[]; image?: string; alt?: string; icon?: "film" | "work" };

export const programs: Program[] = [
  { slug: "youth-empowerment", title: "Youth Empowerment Programme", tag: "Youth empowerment", image: "/images/408A0585.jpg", alt: "Mtwapa Premier CBO members serving at a community event",
    short: "Leadership, mentorship, life skills and community action that help young people shape their future.",
    intro: "We prepare young people to lead. Alongside training and mentorship we run campaigns that reduce crime and drug abuse and bring the community together.",
    activities: ["Leadership training", "Career mentorship", "Digital and financial literacy", "Anti-drug abuse campaigns", "Community dialogue and conflict resolution", "Clean-ups, tree planting and health awareness", "Volunteerism"] },
  { slug: "scholarship", title: "Scholarship", tag: "Scholarships", image: "/images/408A0531.jpg", alt: "Young community members and organizers at a Mtwapa Premier CBO event",
    short: "Helping learners access scholarship opportunities, mentorship and guidance for their education.",
    intro: "Our Education Support Programme mentors learners, provides career guidance and connects young people to scholarship opportunities so they can pursue their goals.",
    activities: ["Scholarship linkage opportunities", "School mentorship", "Career guidance", "Academic motivation talks", "Planned scholarships for talented players"] },
  { slug: "economic-empowerment", title: "Economic Empowerment Programme", tag: "Enterprise", image: "/images/408A0063.jpg", alt: "Mtwapa Premier CBO community members at an event",
    short: "Skills and start-up support that help young people earn a living.",
    intro: "Unemployment is one of the biggest challenges facing young people. We build practical skills and link youth to enterprise and work opportunities.",
    activities: ["Entrepreneurship skills", "Vocational training", "Financial literacy", "Youth enterprise initiatives", "Employment and linkage opportunities"] },
  { slug: "film-and-arts", title: "Film and Arts", tag: "Film and arts", image: "/images/408A0563.jpg", alt: "Mtwapa Premier CBO members at a community celebration",
    short: "Creative opportunities in film, music, drama and other arts.",
    intro: "We create space for young people in Mtwapa to tell their own stories and develop their creativity through film, music, drama and community arts.",
    activities: ["Short films and documentaries on community life", "Match-day photography and video", "Music, dance and drama performances", "Creative workshops with local artists", "Showcases at league and community events"] },
  { slug: "sports", title: "Sports", tag: "Sports", image: "/images/WhatsApp Image 2026-12-01 at 12.14.12 AM.jpeg", alt: "Mtwapa Premier CBO member speaking beside a projected programme",
    short: "Football and other sporting activities that build talent, discipline and teamwork.",
    intro: "Sport is one of our tools for discipline, leadership and unity. Our Football Development Programme trains young players, scouts new talent and runs the Mtwapa Premier League, one of the most vibrant grassroots competitions on the Kenyan Coast.",
    activities: ["Senior League - 18+", "Junior League - U17/U14", "Ladies League", "Beach Soccer Tournaments", "7-a-side Turf Tournaments"] },
  { slug: "advertising", title: "Company Advertisement", tag: "Advertising", image: "/images/WhatsApp Image 2026-12-01 at 12.14.12 AM (2).jpeg", alt: "Mtwapa Premier CBO leaders at a youth empowerment event",
    short: "Partner with us to connect your brand with local communities while investing in young people.",
    intro: "Our matches and community events bring people together across Mtwapa and Kilifi. Partners gain visibility with local audiences while directly supporting opportunities for young people.",
    activities: ["Banner and signage at match grounds", "Jersey and kit branding", "League and tournament sponsorship", "Brand activations at community events", "Recognition across our website and social media"] },
];

export const juniorLeaguePhotos = [
  "WhatsApp Image 2026-12-02 at 1.15.53 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.53 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.54 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.54 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.54 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.55 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.55 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.55 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.56 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.56 PM (1).jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.56 PM (2).jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.57 PM.jpeg",
  "WhatsApp Image 2026-12-02 at 1.15.57 PM (1).jpeg",
].map((filename) => ({
  src: `/images/pillars/sports/junior-league-u17-u14/${filename}`,
  alt: "Junior league football players and coaches gathered at the field",
}));

export const vision = "A thriving, inclusive community where young people are empowered to reach their potential and contribute positively to society.";
export const mission = "To empower young people and strengthen the community through mentorship, education, leadership, life skills, creative arts, enterprise and sports, including football.";
export const values = ["Integrity", "Teamwork", "Accountability", "Inclusivity", "Professionalism", "Discipline", "Respect", "Innovation", "Community Service", "Excellence"];
export const objectives = [
  "Mentor young people on leadership, discipline and positive living",
  "Empower youth through entrepreneurship, vocational training and life skills",
  "Encourage education through sports",
  "Reduce youth involvement in crime, drug abuse and other social vices",
  "Promote peace, unity and social cohesion in the community",
  "Build partnerships with government, NGOs, businesses and development partners",
  "Promote gender equality by encouraging both boys and girls to play",
  "Promote sports as a tool for social and economic development",
  "Identify and nurture football talent among children and youth",
  "Organize football tournaments and community sporting events",
];
export const beneficiaries = ["Children and youth", "Schools", "Vulnerable families", "Women and girls interested in sports", "Community volunteers", "Football players", "Community sports clubs"];
export const partnersWelcome = ["National Government", "County Government of Kilifi", "Schools", "Football academies", "Sports organizations", "NGOs", "Faith-based organizations", "Corporate institutions", "Development partners", "Individual supporters"];
export const impact = ["Created opportunities for youth to take part in community development", "Inspired hope and self-reliance among young people", "Strengthened social cohesion through sport", "Promoted discipline and positive behaviour", "Engaged youth in structured football activities", "Identified and mentored emerging talent"];
export const futurePlans = ["Develop youth enterprise and employment initiatives", "Create scholarship opportunities for talented players", "Build partnerships with national and international sports organizations", "Establish a modern football academy", "Develop a community sports ground", "Train certified football coaches and referees", "Introduce women's football programmes"];

export const stats = [
  { n: String(programs.length), l: "Program areas" },
  { n: String(beneficiaries.length), l: "Community groups served" },
  { n: String(objectives.length), l: "Community objectives" },
  { n: "2022", l: "Serving Mtwapa since" },
];

export const editions = [
  { year: "2022", name: "1st edition", champion: "Starlight United", note: "Twelve pioneering teams played every Sunday at Mtwapa KP Ground." },
  { year: "2023", name: "2nd edition", champion: "Kicks United", note: "Eighteen teams. Kicks United beat Sunset FC at Kanamai Ground in December." },
  { year: "2024", name: "3rd edition", champion: "Travelers Beach FC", note: "More teams joined. Travelers Beach won the championship in December." },
  { year: "2025", name: "4th edition", champion: "Fuhua FC", note: "A new club shocked the crowd by beating Travelers Beach." },
  { year: "2026", name: "5th edition", champion: "In progress", note: "Running from mid-March to mid-December across eight fields." },
];
export const fields = ["Mtwapa KP", "Kanamai", "Mtomondoni", "Shanzu Harare", "Bomani Kireme", "Divers, Msumarini", "Vipingo Crossroad", "Vipingo Community"];

export const sponsorship = [
  { item: "Ten sets of jerseys", detail: "For the top ten teams. Each set costs Ksh 15,000." },
  { item: "Twenty quality balls", detail: "One ball for each of the top twenty teams. Each ball costs Ksh 5,000." },
];

type Match = [venue: string, home: string, hs: number | null, away: string, as: number | null];
export const results: { label: string; rows: Match[] }[] = [
  { label: "Saturday", rows: [
    ["Kanamai", "Young Progressive", 0, "Bahari United", 1], ["Mtwapa KP", "Laliga FC", 2, "Mtepeni United", 1],
    ["Bomani", "Sunset", 2, "Baraza", 2], ["Divers", "Mgandini", 0, "Mtwapa Seniors", 0],
    ["Mtomondoni", "Mtwapa All Stars", 1, "Mvita Oils", 2], ["Kari", "Komboa", 2, "Zion FC", 1],
  ] },
  { label: "Sunday 2 August 2026", rows: [
    ["Annex Shanzu Majaoni", "Youngstars FC", 2, "Dola FC", 1], ["Kanamai", "Kanamai FC", 2, "Kimbunga FC", 3],
    ["Mtwapa KP", "Mikanjuni", 1, "Funsun", 2], ["Mtwapa KP", "Revolution FC", 1, "Ambassadors", 0],
    ["Mtomondoni", "Fuhua FC", 0, "Young Heroes FC", 0], ["Bomani", "Kicks United FC", 4, "Mega FC", 0],
    ["Divers", "Bomani Youth", null, "Poster Rangers", 0], ["Vipingo Crossroad", "Kilifi South Teachers", 1, "AMA +4 FC", 2],
    ["Rea Vipingo", "Mpatempate FC", 0, "Travelers Beach FC", 1],
  ] },
];

export const news = [
  { slug: "league-2026-fifth-edition", title: "Mtwapa Premier League 2026: the fifth edition is here", date: "March 2026",
    excerpt: "Our biggest season yet, spread across eight fields from Mtwapa to Vipingo.",
    body: ["The fifth edition of the Mtwapa Premier League began in mid-March 2026 and runs through to mid-December. Matches are spread across eight fields: Mtwapa KP, Kanamai, Mtomondoni, Shanzu Harare, Bomani Kireme, Divers (Msumarini), Vipingo Crossroad and Vipingo Community.", "What began in 2022 as a single-ground competition with twelve teams has grown into a multi-venue league, with big crowds at Kanamai, Mtomondoni and Vipingo."] },
  { slug: "fuhua-fc-2025-champions", title: "Fuhua FC crowned 2025 champions", date: "2025",
    excerpt: "A new club in the arena beat Travelers Beach in a decider to take the fourth-edition title.",
    body: ["Fuhua FC, a new outfit in the league, shocked the crowd by beating Travelers Beach FC in a match that decided the winner by points, and were crowned champions of the fourth edition.", "Travelers Beach had won the title in December 2024, Kicks United in 2023 and Starlight United in the first edition in 2022."] },
  { slug: "support-the-2026-league", title: "Help us kit out the 2026 league", date: "2026",
    excerpt: "We are seeking support for jerseys and balls for the participating teams.",
    body: ["To run the 2026 league successfully, Mtwapa Premier CBO is seeking support for ten sets of jerseys, to award the top ten teams, and twenty quality balls, one for each of the top twenty teams.", "Each set of jerseys costs Ksh 15,000 and each ball costs Ksh 5,000. Any contribution helps young people in Mtwapa. Businesses and individuals can contact us to give or to sponsor."] },
];

export const gallery = [
  { src: "/images/408A0008.jpg", alt: "Community event hosted by Mtwapa Premier CBO", caption: "Community event" },
  { src: "/images/408A0063.jpg", alt: "Mtwapa Premier CBO community and event photograph", caption: "Community photograph" },
  { src: "/images/408A0116.jpg", alt: "Mtwapa Premier CBO community and event photograph", caption: "Community photograph" },
  { src: "/images/408A0193.jpg", alt: "Mtwapa Premier CBO community and event photograph", caption: "Community photograph" },
  { src: "/images/408A0531.jpg", alt: "Mtwapa Premier CBO community and event photograph", caption: "Community photograph" },
  { src: "/images/408A0563.jpg", alt: "Mtwapa Premier CBO community and event photograph", caption: "Community photograph" },
  { src: "/images/408A0585.jpg", alt: "Mtwapa Premier CBO community and event photograph", caption: "Community photograph" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.10 AM (1).jpeg", alt: "Community speaker addresses attendees at a Mtwapa Premier CBO event", caption: "Community event speaker" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.10 AM (2).jpeg", alt: "Mtwapa Premier CBO representative speaks at a gathering", caption: "CBO representative" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.10 AM.jpeg", alt: "Guest speaker at a Mtwapa Premier CBO gathering", caption: "Guest speaker" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.11 AM (1).jpeg", alt: "Community members attend a Mtwapa Premier CBO event", caption: "Community members" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.11 AM (2).jpeg", alt: "CBO representative speaks to community members", caption: "Community discussion" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.11 AM (3).jpeg", alt: "Women participate in a Mtwapa Premier CBO gathering", caption: "Community participation" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.11 AM.jpeg", alt: "Mtwapa Premier CBO members at a community gathering", caption: "CBO community gathering" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.12 AM (1).jpeg", alt: "Community members at a Mtwapa Premier CBO event", caption: "Community gathering" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.12 AM (2).jpeg", alt: "Mtwapa Premier CBO leaders at a youth empowerment event", caption: "Youth empowerment programme" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.12 AM (3).jpeg", alt: "CBO representative speaks at a community event", caption: "Community event address" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.12 AM.jpeg", alt: "Mtwapa Premier CBO member speaking beside a projected programme", caption: "Programme presentation" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.13 AM (1).jpeg", alt: "Mtwapa Premier CBO member speaking at an event", caption: "CBO event" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.13 AM (2).jpeg", alt: "CBO leaders and community members at an event", caption: "Community celebration" },
  { src: "/images/WhatsApp Image 2026-12-01 at 12.14.13 AM.jpeg", alt: "Mtwapa Premier CBO leaders at a community event", caption: "CBO leaders" },
];
