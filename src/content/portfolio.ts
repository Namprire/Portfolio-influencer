export type Platform = "TikTok" | "Instagram";

export type Campaign = {
  slug: string;
  title: string;
  brand: string;
  platform: Platform;
  views: number;
  viewsLabel: string;
  href: string;
  thumbnail?: string;
};

export type Brand = { name: string; logo: string };
export type Service = { title: string; description: string };
export type Testimonial = {
  brand: string;
  quote: string;
  project: string;
  year: string;
};

const campaigns: Campaign[] = [
  {
    slug: "acer-42m",
    title: "Viral Tech Find",
    brand: "Acer",
    platform: "TikTok",
    views: 42_000_000,
    viewsLabel: "42M",
    href: "https://www.tiktok.com/@nam__p/video/6949227632659664133?lang=de-DE",
    thumbnail: "/work/acer-42m-fake-window.webp",
  },
  {
    slug: "acer-12-2m",
    title: "Acer Product Showcase",
    brand: "Acer",
    platform: "Instagram",
    views: 12_200_000,
    viewsLabel: "12.2M",
    href: "https://www.instagram.com/reel/CNgA-zSITXr/",
    thumbnail: "/work/acer-12-2m.jpg",
  },
  {
    slug: "xiaomi-4-9m",
    title: "Desk Setup Finds",
    brand: "Xiaomi",
    platform: "TikTok",
    views: 4_900_000,
    viewsLabel: "4.9M",
    href: "https://www.tiktok.com/@nam__p/video/6987813292475501830?lang=de-DE",
    thumbnail: "/work/xiaomi-4-9m.webp",
  },
  {
    slug: "vividstorm-4-1m",
    title: "Room Setup Upgrade",
    brand: "Vividstorm",
    platform: "TikTok",
    views: 4_100_000,
    viewsLabel: "4.1M",
    href: "https://www.tiktok.com/@nam__p/video/7100236084981894406",
    thumbnail: "/work/vividstorm-4-1m.webp",
  },
  {
    slug: "obsbot-2-6m",
    title: "Compact Webcam Demo",
    brand: "OBSBOT",
    platform: "TikTok",
    views: 2_600_000,
    viewsLabel: "2.6M",
    href: "https://www.tiktok.com/@nam__p/video/6986695756753259782?lang=de-DE",
    thumbnail: "/work/obsbot-2-6m.webp",
  },
  {
    slug: "jmgo-1-8m",
    title: "Smart Projector Setup",
    brand: "JMGO",
    platform: "TikTok",
    views: 1_800_000,
    viewsLabel: "1.8M",
    href: "https://www.tiktok.com/@nam__p/video/6982975123087199494?lang=de-DE",
    thumbnail: "/work/jmgo-1-8m.webp",
  },
  {
    slug: "gigabyte-1-2m",
    title: "PC Hardware Find",
    brand: "Gigabyte",
    platform: "TikTok",
    views: 1_200_000,
    viewsLabel: "1.2M",
    href: "https://www.tiktok.com/@nam__p/video/7136599650559102213",
    thumbnail: "/work/gigabyte-1-2m.webp",
  },
  {
    slug: "govee-1-1m",
    title: "Smart Lighting Setup",
    brand: "Govee",
    platform: "TikTok",
    views: 1_100_000,
    viewsLabel: "1.1M",
    href: "https://www.tiktok.com/@nam__p/video/7049066628058729733",
    thumbnail: "/work/govee-1-1m.webp",
  },
  {
    slug: "narwal-1m",
    title: "Robot Vacuum Showcase",
    brand: "Narwal",
    platform: "Instagram",
    views: 1_000_000,
    viewsLabel: "1M",
    href: "https://www.instagram.com/reel/CSj9U2OjshE/",
    thumbnail: "/work/narwal-1m.jpg",
  },
  {
    slug: "jmgo-250k",
    title: "Home Cinema Demo",
    brand: "JMGO",
    platform: "Instagram",
    views: 250_000,
    viewsLabel: "250K",
    href: "https://www.instagram.com/reel/CTaTIxejjUj/",
    thumbnail: "/work/jmgo-250k.jpg",
  },
];

const brands: Brand[] = [
  { name: "Acer", logo: "/brands/acer.svg" },
  { name: "JMGO", logo: "/brands/jmgo.png" },
  { name: "Vividstorm", logo: "/brands/vividstorm.png" },
  { name: "Gigabyte", logo: "/brands/gigabyte.png" },
  { name: "Govee", logo: "/brands/govee.png" },
  { name: "Narwal", logo: "/brands/narwal.png" },
  { name: "Yeedi", logo: "/brands/yeedi.png" },
  { name: "OBSBOT", logo: "/brands/obsbot.png" },
  { name: "Xiaomi", logo: "/brands/xiaomi.svg" },
  { name: "Banggood", logo: "/brands/banggood.png" },
  { name: "Fifine", logo: "/brands/fifine.png" },
  { name: "FlexiSpot", logo: "/brands/flexispot.png" },
  { name: "Autonomous", logo: "/brands/autonomous.png" },
  { name: "Drop", logo: "/brands/drop.png" },
  { name: "Divoom", logo: "/brands/divoom.png" },
  { name: "Notion", logo: "/brands/notion.svg" },
  { name: "Mountain.gg", logo: "/brands/mountain-gg.png" },
  { name: "Dangbei", logo: "/brands/dangbei.png" },
  { name: "ROKR", logo: "/brands/rokr.png" },
  { name: "SHARGE", logo: "/brands/sharge.png" },
  { name: "Akko", logo: "/brands/akko.png" },
  { name: "EZVALO", logo: "/brands/ezvalo.png" },
  { name: "SwitchBot", logo: "/brands/switchbot.png" },
  { name: "Quntis", logo: "/brands/quntis.png" },
  { name: "Famiworths", logo: "/brands/famiworths.png" },
  { name: "Bosch", logo: "/brands/bosch.svg" },
  { name: "Audi", logo: "/brands/audi.svg" },
];

export const portfolio = {
  email: "nam2002.NN@gmail.com",
  socials: {
    tiktok: "https://www.tiktok.com/@nam__p?lang=de-DE",
    instagram: "https://www.instagram.com/nam___p/",
  },
  hero: {
    eyebrow: "Technology creator · UGC · Creative concepts",
    title: "Tech creator for brands worth watching",
    description:
      "I turn technology, AI, and everyday products into short-form stories people actually want to watch.",
  },
  campaigns,
  brands,
  audience: {
    age: { label: "Aged 18–34", value: "85.4%" },
    gender: [
      { label: "Male", value: "56.4%" },
      { label: "Female", value: "43.6%" },
    ],
    markets: [
      { label: "United States", value: "45%" },
      { label: "Australia", value: "21%" },
      { label: "United Kingdom", value: "8%" },
    ],
  },
  services: [
    {
      title: "Sponsored Content",
      description: "Creator-led posts published to Nam’s social channels.",
    },
    {
      title: "UGC for Paid & Organic Use",
      description: "Brand-owned short-form assets for organic channels or advertising.",
    },
    {
      title: "Creative Concepts for Tech & AI Brands",
      description: "Hooks, concepts, scripting, and product storytelling for complex products.",
    },
  ] satisfies Service[],
  about:
    "I pair hands-on creator experience with a technical background in AI and software. My international work includes CERN and in-house experience creating technology marketing content at Bosch and Audi.",
  testimonials: [
    {
      brand: "ROKR / Robotime",
      project: "Product collaboration",
      year: "2026",
      quote:
        "It has been an absolute pleasure collaborating with you. We truly appreciate the creativity, effort, and professionalism you’ve brought to every project.",
    },
    {
      brand: "Quntis",
      project: "Lighting campaign",
      year: "2026",
      quote: "We collaborated in 2026, and we really liked your work.",
    },
  ] satisfies Testimonial[],
} as const;
