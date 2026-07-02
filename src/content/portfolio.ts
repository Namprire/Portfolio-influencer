export type Platform = "TikTok" | "Instagram";

export type Campaign = {
  slug: string;
  brand: string;
  platform: Platform;
  views: number;
  viewsLabel: string;
  href: string;
  thumbnail: string;
};

export type Brand = { name: string; logo: string };
export type Service = { title: string; description: string };
export type Testimonial = { brand: string; quote: string };

const campaigns: Campaign[] = [
  {
    slug: "acer-42m",
    brand: "Acer",
    platform: "TikTok",
    views: 42_000_000,
    viewsLabel: "42M",
    href: "https://www.tiktok.com/@nam__p/video/6949227632659664133?lang=de-DE",
    thumbnail: "/work/acer-42m.webp",
  },
  {
    slug: "acer-12-2m",
    brand: "Acer",
    platform: "Instagram",
    views: 12_200_000,
    viewsLabel: "12.2M",
    href: "https://www.instagram.com/reel/CNgA-zSITXr/",
    thumbnail: "/work/acer-12-2m.webp",
  },
  {
    slug: "xiaomi-4-9m",
    brand: "Xiaomi",
    platform: "TikTok",
    views: 4_900_000,
    viewsLabel: "4.9M",
    href: "https://www.tiktok.com/@nam__p/video/6987813292475501830?lang=de-DE",
    thumbnail: "/work/xiaomi-4-9m.webp",
  },
  {
    slug: "vividstorm-4-1m",
    brand: "Vividstorm",
    platform: "TikTok",
    views: 4_100_000,
    viewsLabel: "4.1M",
    href: "https://www.tiktok.com/@nam__p/video/7100236084981894406",
    thumbnail: "/work/vividstorm-4-1m.webp",
  },
  {
    slug: "obsbot-2-6m",
    brand: "OBSBOT",
    platform: "TikTok",
    views: 2_600_000,
    viewsLabel: "2.6M",
    href: "https://www.tiktok.com/@nam__p/video/6986695756753259782?lang=de-DE",
    thumbnail: "/work/obsbot-2-6m.webp",
  },
  {
    slug: "jmgo-1-8m",
    brand: "JMGO",
    platform: "TikTok",
    views: 1_800_000,
    viewsLabel: "1.8M",
    href: "https://www.tiktok.com/@nam__p/video/6982975123087199494?lang=de-DE",
    thumbnail: "/work/jmgo-1-8m.webp",
  },
  {
    slug: "gigabyte-1-2m",
    brand: "Gigabyte",
    platform: "TikTok",
    views: 1_200_000,
    viewsLabel: "1.2M",
    href: "https://www.tiktok.com/@nam__p/video/7136599650559102213",
    thumbnail: "/work/gigabyte-1-2m.webp",
  },
  {
    slug: "govee-1-1m",
    brand: "Govee",
    platform: "TikTok",
    views: 1_100_000,
    viewsLabel: "1.1M",
    href: "https://www.tiktok.com/@nam__p/video/7049066628058729733",
    thumbnail: "/work/govee-1-1m.webp",
  },
  {
    slug: "narwal-1m",
    brand: "Narwal",
    platform: "Instagram",
    views: 1_000_000,
    viewsLabel: "1M",
    href: "https://www.instagram.com/reel/CSj9U2OjshE/",
    thumbnail: "/work/narwal-1m.webp",
  },
  {
    slug: "jmgo-250k",
    brand: "JMGO",
    platform: "Instagram",
    views: 250_000,
    viewsLabel: "250K",
    href: "https://www.instagram.com/reel/CTaTIxejjUj/",
    thumbnail: "/work/jmgo-250k.webp",
  },
];

const brandNames = [
  "Acer",
  "JMGO",
  "Vividstorm",
  "Gigabyte",
  "Govee",
  "Narwal",
  "Yeedi",
  "OBSBOT",
  "Xiaomi",
  "Banggood",
  "Fifine",
  "FlexiSpot",
  "Autonomous",
  "Drop",
  "Divoom",
  "Notion",
  "Mountain.gg",
  "Dangbei",
  "ROKR",
  "SHARGE",
  "Akko",
  "EZVALO",
  "SwitchBot",
  "Quntis",
  "Famiworths",
  "Bosch",
  "Audi",
] as const;

const logoSlug = (name: string) => name.toLowerCase().replaceAll(".", "-").replaceAll(" ", "-");

export const portfolio = {
  email: "nam2002.NN@gmail.com",
  socials: {
    tiktok: "https://www.tiktok.com/@nam__p?lang=de-DE",
    instagram: "https://www.instagram.com/nam___p/",
  },
  hero: {
    eyebrow: "Technology creator · UGC · Creative concepts",
    title: "Creator-led stories that make technology worth trying.",
    description:
      "I help technology and AI brands turn complex products into concise, human short-form content built for attention.",
  },
  campaigns,
  brands: brandNames.map(
    (name): Brand => ({
      name,
      logo: `/brands/${logoSlug(name)}.svg`,
    }),
  ),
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
      quote:
        "It has been an absolute pleasure collaborating with you. We truly appreciate the creativity, effort, and professionalism you’ve brought to every project.",
    },
    {
      brand: "Quntis",
      quote: "We collaborated in 2023, and we really liked your work.",
    },
  ] satisfies Testimonial[],
} as const;
