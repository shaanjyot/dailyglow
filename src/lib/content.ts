import {
  pillarImages,
  productImages,
  illustrations,
  lifestyleImages,
} from "@/lib/assets";

export const site = {
  name: "Daily Glow Co",
  url: "https://www.dailyglowco.com.au",
  email: "hello@dailyglowco.com.au",
  year: 2026,
  disclaimer:
    "These statements have not been evaluated by the TGA. Not intended to diagnose, treat, cure or prevent any disease.",
} as const;

export { illustrations };

export const hero = {
  eyebrow: "Product of Australia · Botanical liquid sachets",
  headline: "Wellness, tear by tear.",
  subheadline:
    "Five botanical liquid sachets, five real needs — gut, sleep, skin, mood and women's wellness. No capsules. No mixing. Just tear, drink and glow.",
  primaryCta: { label: "Shop the range", href: "#range" },
  secondaryCta: { label: "Our story", href: "#story" },
} as const;

export const trustBadges = [
  "Product of Australia",
  "No added sugar",
  "Vegetarian friendly",
  "Clean label",
] as const;

export const brandStory = {
  id: "story",
  standFor: "What do we stand for and our vision?",
  vision: "Everyday Wellness, Everlasting Glow",
  visionBody: [
    "Daily Glow Co is committed to making radiant beauty and lasting wellness a natural part of everyday life. Inspired by Australia's clean lifestyle, we create self-care that's uncomplicated, halal-conscious, and powered by premium formulations.",
    "We believe in helping individuals feel confident in their skin, every single day.",
  ],
  mission: "Crafting everyday wellness that nurtures beauty from within.",
} as const;

/** Editorial vision panels — guidebook campaign layouts */
export const visionPanels = [
  {
    title: "Glow like a true GirlBoss",
    support: "Where confidence meets care.",
    image: lifestyleImages.girls2,
    imageAlt: "Friends glowing together outdoors",
    layout: "girlboss" as const,
  },
  {
    title: "Your daily ritual of radiance",
    support: "Empowering beauty from the inside out.",
    image: lifestyleImages.girl3,
    imageAlt: "Woman smiling in soft indoor light",
    layout: "ritual" as const,
  },
  {
    title: "Inner Beauty starts here",
    support: "Botanicals that support balance and calm confidence.",
    image: lifestyleImages.girl1,
    imageAlt: "Portrait of everyday radiance",
    layout: "tile" as const,
  },
  {
    title: "Sip your way to better sleep",
    support: "A quiet evening ritual in one tear-and-drink sachet.",
    image: lifestyleImages.girl5,
    imageAlt: "Calm evening wellness moment",
    layout: "tile" as const,
  },
  {
    title: "Nutrition your true glow",
    support: "Premium formulations for lasting, everyday wellness.",
    image: lifestyleImages.girl7,
    imageAlt: "Natural glow lifestyle portrait",
    layout: "tile" as const,
  },
] as const;

export const whyPoints = [
  {
    title: "Product of Australia",
    body: "Locally manufactured under strict Australian standards — a trust signal you can see on every box.",
  },
  {
    title: "Botanical ingredients",
    body: "Traditional herbs and extracts, thoughtfully sourced and dosed for everyday wellness.",
  },
  {
    title: "Liquid sachet format",
    body: "No capsules, no powders, no mixing. Tear one sachet and drink, ready in seconds.",
  },
  {
    title: "Clean label",
    body: "Sugar free, vegetarian friendly, no artificial colours. What's on the label is what's inside.",
  },
] as const;

export const howItWorks = [
  {
    step: "01",
    title: "Tear open a sachet",
    body: "Each box holds 14 single-serve 20mL sachets — a 14-day supply of your chosen blend.",
  },
  {
    step: "02",
    title: "Drink it straight, or with water",
    body: "Take it neat for a quick shot, or mix into a glass of water. No blending, no waiting.",
  },
  {
    step: "03",
    title: "Make it a daily ritual",
    body: "One sachet a day. Track how you feel, and build the habit that fits your routine.",
  },
] as const;

export type Product = {
  id: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  ingredients: string;
  flavour: string;
  format: string;
  price: string;
  diet: string;
  benefits: string[];
  howToUse: string;
  accent: string;
  pastel: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "kacip-fatimah",
    category: "Women's Wellness",
    name: "Kacip Fatimah",
    tagline: "Women's wellness, the traditional way",
    description:
      "Built around Kacip Fatimah, a herb traditionally used across Southeast Asia to support women's hormonal balance and vitality, paired with ginseng for natural energy. A trusted botanical, reimagined in a modern liquid ritual.",
    ingredients: "Kacip Fatimah, Ginseng",
    flavour: "Lychee",
    format: "14 × 20mL sachets (14-day supply)",
    price: "AUD $25",
    diet: "Sugar free, vegetarian",
    benefits: [
      "Traditionally used to support women's hormonal wellbeing",
      "Ginseng to support natural energy and vitality",
      "Tear, drink, go — no capsules or mixing",
    ],
    howToUse:
      "Tear one 20mL sachet daily. Drink directly or mixed with a glass of water.",
    accent: "#CE465E",
    // Matches Kacip packaging / rose lifestyle field
    pastel: "#E8A4B8",
    image: productImages.kacipBox,
  },
  {
    id: "lumiwhite",
    category: "Skin Brightening",
    name: "Lumiwhite",
    tagline: "Glow from within",
    description:
      "A daily dose of acerola and white tomato extract, formulated to support skin brightness and an even, radiant complexion — from the inside out, not another step in your skincare routine.",
    ingredients: "Acerola, White Tomato Extract",
    flavour: "Cherry Blossom",
    format: "14 × 20mL sachets (14-day supply)",
    price: "AUD $25",
    diet: "Sugar free, vegetarian",
    benefits: [
      "Natural vitamin C from acerola to support skin health",
      "White tomato extract, traditionally valued for brightening",
      "A tasty daily ritual, ready in seconds",
    ],
    howToUse:
      "Tear one 20mL sachet daily. Drink directly or mixed with a glass of water.",
    accent: "#EF8F83",
    // Soft lavender-peach from Lumiwhite pack
    pastel: "#F0D8D4",
    image: productImages.lumiBox,
  },
  {
    id: "daily-tumies",
    category: "Gut Health",
    name: "Daily Tumies",
    tagline: "Happy gut, happy you",
    description:
      "Formulated with baobab fruit and L-Carnitine to support digestive comfort and everyday gut health — a refreshing blood orange ritual that fits before breakfast or on the go.",
    ingredients: "Baobab Fruit, L-Carnitine",
    flavour: "Blood Orange",
    format: "14 × 20mL sachets (14-day supply)",
    price: "AUD $25",
    diet: "Sugar free, vegetarian",
    benefits: [
      "Baobab fruit, rich in prebiotic fibre, to support gut health",
      "L-Carnitine to support everyday metabolism",
      "No mixing, no mess — just tear and drink",
    ],
    howToUse:
      "Tear one 20mL sachet daily. Drink directly or mixed with a glass of water.",
    accent: "#F05B43",
    pastel: "#F5A090",
    // ponytail: no alpha Tumies mock yet — use transparent Dreamease box tint wrong; keep lineup cover until Mock_Box lands
    image: productImages.tumiesHero,
  },
  {
    id: "dreamease",
    category: "Sleep Support",
    name: "Dreamease",
    tagline: "Wind down, drift off",
    description:
      "A calming blend of ashwagandha and hibiscus, formulated to help support relaxation and quality sleep. Part of a wind-down ritual — sip it 30 minutes before bed.",
    ingredients: "Ashwagandha, Hibiscus",
    flavour: "Mixed Berry",
    format: "14 × 20mL sachets (14-day supply)",
    price: "AUD $25",
    diet: "Sugar free, vegetarian",
    benefits: [
      "Ashwagandha, traditionally used to support relaxation and stress response",
      "Hibiscus for a naturally calming, antioxidant-rich blend",
      "45% of Australians report poor sleep quality — this is your reset",
    ],
    howToUse:
      "Tear one 20mL sachet approximately 30 minutes before bed. Drink directly or mixed with a glass of water.",
    accent: "#5B4A99",
    // Mint from Dreamease pack (not the peach plate behind dreamease.webp)
    pastel: "#B8D9C8",
    image: productImages.dreameaseBox,
  },
  {
    id: "mood-ease",
    category: "Mood & Calm",
    name: "Mood Ease",
    tagline: "Calm, on tap",
    description:
      "Turmeric, lavender and chamomile combine in a soothing daily sachet formulated to support mood balance and a sense of calm — a gentle reset for busy minds, any time of day.",
    ingredients: "Turmeric, Lavender, Chamomile",
    flavour: "Orange Blossom",
    format: "14 × 20mL sachets (14-day supply)",
    price: "AUD $25",
    diet: "Sugar free, vegetarian",
    benefits: [
      "Turmeric for traditional wellness support",
      "Lavender and chamomile, traditionally used to support calm",
      "A floral daily reset — no bitter herbal aftertaste",
    ],
    howToUse:
      "Tear one 20mL sachet daily. Drink directly or mixed with a glass of water.",
    accent: "#F6932C",
    // Sage from Mood Ease pack
    pastel: "#C8D6BE",
    image: productImages.moodBox,
  },
];

/** Exact Brand Outlook copy + photography structure from Design Guidebook */
export const pillars = [
  {
    title: "Botanical Remedy",
    titleLines: ["Botanical", "Remedy"] as const,
    body: "Rooted in nature's wisdom, our products are powered by botanical actives that support the body's natural balance and radiance.",
    image: pillarImages.botanical,
    imageAlt: "Dried botanical herbs in a glass jar",
  },
  {
    title: "Halal - Conscious",
    titleLines: ["Halal -", "Conscious"] as const,
    body: "Every formula is crafted with integrity. Free from alcohol, gelatin, and any ingredient that does not align with halal principles.",
    image: pillarImages.halal,
    imageAlt: "Hands preparing a fresh botanical blend",
  },
  {
    title: "Australian Made",
    titleLines: ["Australian", "Made"] as const,
    body: "Premium quality, guided by Australia's clean and trusted standards.",
    image: pillarImages.australia,
    imageAlt: "Australian flag",
  },
] as const;

export const marqueeItems = [
  "Tear · Drink · Glow",
  "Botanical liquid sachets",
  "Product of Australia",
  "Sugar free",
  "Vegetarian friendly",
  "14-day ritual",
  "Halal-conscious",
] as const;
