export type AssetRole =
  | "hero"
  | "portrait"
  | "consultation"
  | "community"
  | "tarot"
  | "brand"
  | "og"
  | "social"
  | "reference";

export interface SiteAsset {
  readonly id: string;
  readonly src: `/images/${string}.webp`;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption?: string;
  readonly role: AssetRole;
  readonly source: string;
}

export const OFFICIAL_LOGO: SiteAsset = {
  id: "official-brand-logo",
  src: "/images/brand/the-ultimate-path-logo.webp",
  width: 900,
  height: 600,
  alt: "The Ultimate Path official pink lotus and gold emblem logo",
  caption: "The Ultimate Path · Gorakhnath, Gorakhpur",
  role: "brand",
  source: "Client Google Drive official logo asset (converted to WebP)",
};

export const FAVICON_LOGO: SiteAsset = {
  id: "favicon-brand-logo",
  src: "/images/brand/favicon-logo.webp",
  width: 512,
  height: 512,
  alt: "The Ultimate Path official square lotus emblem icon",
  role: "brand",
  source: "Square crop of official pink lotus emblem logo (WebP)",
};

export const LOTUS_SACRED_GEOMETRY: SiteAsset = {
  id: "lotus-sacred-geometry-reference",
  src: "/images/client-reference/lotus-sacred-geometry-reference.webp",
  width: 720,
  height: 930,
  alt: "Luminous lotus blossom framed by antique-gold sacred geometry on deep celestial plum",
  caption: "Sacred lotus & golden geometry",
  role: "brand",
  source: "Client-supplied Revision 03 visual direction reference (WebP)",
};

export const HERO_SACRED_LOTUS_BG: SiteAsset = {
  id: "hero-sacred-lotus-bg",
  src: "/images/hero/sacred-lotus-hero-bg.webp",
  width: 1376,
  height: 768,
  alt: "Luminous rose-pink and champagne-gold sacred geometry lotus on deep obsidian-plum cosmos",
  role: "hero",
  source: "Custom sacred lotus hero backdrop matched to client reference artwork (WebP)",
};

export const ARCHANA_MAROON_PORTRAIT: SiteAsset = {
  id: "archana-maroon-portrait",
  src: "/images/archana/archana-maroon-portrait.webp",
  width: 1086,
  height: 1448,
  alt: "Archana Mahajan smiling warmly in a burgundy and antique-gold bordered silk sari",
  caption: "Archana Mahajan · Founder, The Ultimate Path",
  role: "hero",
  source: "Client Google Drive portrait photograph (converted to WebP)",
};

export const ARCHANA_BLUE_PORTRAIT: SiteAsset = {
  id: "archana-blue-portrait",
  src: "/images/archana/archana-blue-portrait.webp",
  width: 675,
  height: 728,
  alt: "Archana Mahajan portrait wearing a royal blue and burgundy silk sari",
  caption: "Archana Mahajan · Personal Practice",
  role: "portrait",
  source: "Client Google Drive portrait photograph (converted to WebP)",
};

export const ARCHANA_PORTRAIT: SiteAsset = {
  id: "archana-portrait",
  src: "/images/archana/archana-mahajan.webp",
  width: 1200,
  height: 1600,
  alt: "Archana Mahajan seated at her tarot reading table with cards spread before her",
  caption: "Archana Mahajan at her tarot reading table",
  role: "portrait",
  source: "Client-supplied portrait photograph (converted to WebP)",
};

export const ARCHANA_LIFESTYLE_PORTRAIT: SiteAsset = {
  id: "archana-lifestyle-portrait",
  src: "/images/archana/archana-lifestyle-portrait.webp",
  width: 1024,
  height: 1024,
  alt: "Archana Mahajan smiling warmly in an embroidered black floral kurta",
  caption: "Warm portrait between consultations",
  role: "portrait",
  source: "Client-supplied personal portrait (converted to WebP)",
};

export const ARCHANA_PINK_SARI_READING: SiteAsset = {
  id: "archana-pink-sari-reading",
  src: "/images/archana/archana-pink-sari-reading.webp",
  width: 768,
  height: 1024,
  alt: "Archana Mahajan in a pink and gold sari seated at her reading desk fanning tarot cards beside an illuminated tree and crystal arrangement",
  caption: "Reading desk with tarot cards, crystals & warm light",
  role: "consultation",
  source: "Client-supplied consultation photograph (converted to WebP)",
};

export const ARCHANA_READING_CARDS: SiteAsset = {
  id: "archana-reading-cards",
  src: "/images/archana/archana-reading-cards.webp",
  width: 1024,
  height: 684,
  alt: "Archana Mahajan in a sage green sari holding tarot cards at her reading desk",
  caption: "Tarot decks at the reading table",
  role: "consultation",
  source: "Client-supplied consultation photograph (converted to WebP)",
};

export const ARCHANA_CONSULTATION_DESK: SiteAsset = {
  id: "archana-consultation-desk",
  src: "/images/archana/archana-consultation-desk.webp",
  width: 720,
  height: 960,
  alt: "Archana Mahajan seated at her tarot desk with crystals and fanned tarot cards",
  caption: "Inside the Gorakhpur consultation space",
  role: "consultation",
  source: "Client-supplied consultation space photograph (converted to WebP)",
};

export const ARCHANA_IN_SESSION: SiteAsset = {
  id: "archana-in-session",
  src: "/images/archana/archana-in-session.webp",
  width: 960,
  height: 642,
  alt: "Archana Mahajan conducting an in-person tarot consultation across her desk",
  caption: "One-to-one reflective reading in session",
  role: "consultation",
  source: "Client-supplied consultation session photograph (converted to WebP)",
};

export const TAROT_CELESTIAL_ALTAR: SiteAsset = {
  id: "tarot-celestial-altar",
  src: "/images/tarot/tarot-celestial-altar.webp",
  width: 1280,
  height: 853,
  alt: "Tarot cards spread before amethyst crystals, lotus candlelight, and golden celestial motifs",
  caption: "Tarot reflection spread & healing crystals",
  role: "tarot",
  source: "Client Google Drive visual consultation artwork (converted to WebP)",
};

export const APARIGRAHA_CHILDRENS_DAY_GIFTS: SiteAsset = {
  id: "aparigraha-childrens-day-gifts",
  src: "/images/community/aparigraha-childrens-day-gifts.webp",
  width: 960,
  height: 1280,
  alt: "Archana Mahajan smiling with children holding gift packs during Children's Day outreach",
  caption: "Children's Day celebration — sharing stationery & sweets",
  role: "community",
  source: "Client Google Drive Children's Day outreach photo (14 Nov 2026, WebP)",
};

export const APARIGRAHA_CHILDRENS_DAY_GROUP: SiteAsset = {
  id: "aparigraha-childrens-day-group",
  src: "/images/community/aparigraha-childrens-day-group.webp",
  width: 960,
  height: 1280,
  alt: "Archana Mahajan and volunteers gathered with children enjoying treats and celebration",
  caption: "Children's Day smiles and shared joy with community volunteers",
  role: "community",
  source: "Client Google Drive Children's Day outreach photo (converted to WebP)",
};

export const APARIGRAHA_OUTREACH: SiteAsset = {
  id: "aparigraha-outreach",
  src: "/images/community/aparigraha-foundation-outreach.webp",
  width: 768,
  height: 1024,
  alt: "Archana Mahajan sharing snacks with children beneath the Aparigraha Foundation banner",
  caption: "Serving beside the Aparigraha Foundation banner",
  role: "community",
  source: "Client-supplied Aparigraha Foundation outreach photo (converted to WebP)",
};

export const APARIGRAHA_DISTRIBUTION: SiteAsset = {
  id: "aparigraha-distribution",
  src: "/images/community/aparigraha-community-distribution.webp",
  width: 768,
  height: 1024,
  alt: "Archana Mahajan and volunteers distributing food packs to children during Aparigraha Foundation outreach",
  caption: "Distributing snacks & essentials with volunteers",
  role: "community",
  source: "Client-supplied Aparigraha Foundation outreach photo (converted to WebP)",
};

export const APARIGRAHA_GROUP: SiteAsset = {
  id: "aparigraha-group",
  src: "/images/community/aparigraha-group-moment.webp",
  width: 768,
  height: 1024,
  alt: "Archana Mahajan speaking with children and fellow volunteers at an Aparigraha Foundation gathering",
  caption: "In conversation with children and volunteers",
  role: "community",
  source: "Client-supplied Aparigraha Foundation outreach photo (converted to WebP)",
};

export const APARIGRAHA_VOLUNTEERS: SiteAsset = {
  id: "aparigraha-volunteers",
  src: "/images/community/aparigraha-volunteers.webp",
  width: 768,
  height: 1024,
  alt: "Archana Mahajan standing with children and Aparigraha Foundation volunteers after an outreach activity",
  caption: "Volunteers & children together after outreach",
  role: "community",
  source: "Client-supplied Aparigraha Foundation outreach photo (converted to WebP)",
};

export const APARIGRAHA_CARE: SiteAsset = {
  id: "aparigraha-care",
  src: "/images/community/aparigraha-care-sharing.webp",
  width: 768,
  height: 1024,
  alt: "Volunteers and Archana Mahajan handing refreshments to children seated together on mats",
  caption: "Shared refreshments and community care",
  role: "community",
  source: "Client-supplied Aparigraha Foundation outreach photo (converted to WebP)",
};

export const TAROT_CRYSTALS: SiteAsset = {
  id: "tarot-crystals",
  src: "/images/tarot/tarot-cards-crystals.webp",
  width: 900,
  height: 901,
  alt: "Tarot cards arranged with natural crystals on a warm reading surface",
  role: "tarot",
  source: "Gabriela Hughes / Pexels (converted to WebP)",
};

export const TAROT_READING: SiteAsset = {
  id: "tarot-reading",
  src: "/images/tarot/tarot-cards-reading.webp",
  width: 900,
  height: 1600,
  alt: "Close-up of tarot cards laid out for a personal reading",
  role: "tarot",
  source: "Gabriela Hughes / Pexels (converted to WebP)",
};

export const TAROT_CARD_STAR: SiteAsset = {
  id: "tarot-card-the-star",
  src: "/images/tarot/card-the-star.webp",
  width: 480,
  height: 827,
  alt: "XVII The Star classic illustrated tarot card (Rider-Waite-Smith, 1909)",
  caption: "XVII · The Star",
  role: "tarot",
  source: "Pamela Colman Smith / Rider-Waite-Smith (1909, Public Domain WebP)",
};

export const TAROT_CARD_HIGH_PRIESTESS: SiteAsset = {
  id: "tarot-card-high-priestess",
  src: "/images/tarot/card-high-priestess.webp",
  width: 480,
  height: 825,
  alt: "II The High Priestess classic illustrated tarot card (Rider-Waite-Smith, 1909)",
  caption: "II · The High Priestess",
  role: "tarot",
  source: "Pamela Colman Smith / Rider-Waite-Smith (1909, Public Domain WebP)",
};

export const TAROT_CARD_TWO_PENTACLES: SiteAsset = {
  id: "tarot-card-two-of-pentacles",
  src: "/images/tarot/card-two-of-pentacles.webp",
  width: 480,
  height: 829,
  alt: "Two of Pentacles classic illustrated tarot card (Rider-Waite-Smith, 1909)",
  caption: "Two of Pentacles",
  role: "tarot",
  source: "Pamela Colman Smith / Rider-Waite-Smith (1909, Public Domain WebP)",
};

export const TAROT_CARD_SIX_SWORDS: SiteAsset = {
  id: "tarot-card-six-of-swords",
  src: "/images/tarot/card-six-of-swords.webp",
  width: 480,
  height: 829,
  alt: "Six of Swords classic illustrated tarot card (Rider-Waite-Smith, 1909)",
  caption: "Six of Swords",
  role: "tarot",
  source: "Pamela Colman Smith / Rider-Waite-Smith (1909, Public Domain WebP)",
};

export const OG_IMAGE: SiteAsset = {
  id: "og-default",
  src: "/images/brand/og-the-ultimate-path.webp",
  width: 1200,
  height: 630,
  alt: "The Ultimate Path by Archana Mahajan — Tarot readings in Gorakhpur",
  role: "og",
  source: "Derived from client-supplied portrait in editorial frame (WebP)",
};

export const PODCAST_THUMBNAIL: SiteAsset = {
  id: "soulful-moms-podcast-thumb",
  src: "/images/media/soulful-moms-podcast-thumb.webp",
  width: 1280,
  height: 720,
  alt: "Soulful Moms of India podcast thumbnail featuring Archana Mahajan discussing tarot cards",
  role: "social",
  source: "Official YouTube collaboration thumbnail (2B01dacOGwM, native WebP)",
};

export const POSTER_REFERENCE: SiteAsset = {
  id: "poster-reference",
  src: "/images/brand/the-ultimate-path-poster-reference.webp",
  width: 509,
  height: 372,
  alt: "The Ultimate Path original printed signboard reference",
  role: "reference",
  source: "Client-supplied brand signboard reference (retained for archive only)",
};

export const CARD_BG_AMETHYST_MANDALA: SiteAsset = {
  id: "card-bg-amethyst-stardust",
  src: "/images/cards/card-amethyst-stardust.webp",
  width: 720,
  height: 1073,
  alt: "Amethyst crystals and warm champagne stardust on deep cosmic plum",
  role: "tarot",
  source: "Custom celestial 5-senses card texture (WebP)",
};

export const CARD_BG_LOTUS_PETALS: SiteAsset = {
  id: "card-bg-lotus-candlelit",
  src: "/images/cards/card-lotus-candlelit.webp",
  width: 720,
  height: 1073,
  alt: "Candlelit glowing lotus petals against velvet dark plum cosmos",
  role: "tarot",
  source: "Custom celestial lotus card texture (WebP)",
};

export const CARD_BG_CELESTIAL_MOON: SiteAsset = {
  id: "card-bg-moon-orbital",
  src: "/images/cards/card-moon-orbital.webp",
  width: 720,
  height: 964,
  alt: "Golden sacred moon phases and orbital rings over royal plum nebula",
  role: "tarot",
  source: "Custom Golden Universe lunar orbit texture (WebP)",
};

export const CARD_BG_GOLDEN_NEBULA: SiteAsset = {
  id: "card-bg-amber-nebula",
  src: "/images/cards/card-amber-nebula.webp",
  width: 720,
  height: 964,
  alt: "Swirling amber-gold and rose-plum cosmic nebula clouds with stardust",
  role: "tarot",
  source: "Custom Golden Universe nebula texture (WebP)",
};

export const CARD_BG_CARINA_CLIFFS: SiteAsset = {
  id: "card-bg-internet-carina-cliffs",
  src: "/images/cards/card-internet-carina-cliffs.webp",
  width: 720,
  height: 416,
  alt: "Golden cosmic cliffs of the Carina Nebula glittering with starlight (NASA Webb)",
  role: "tarot",
  source: "NASA / ESA / CSA / STScI JWST Carina Nebula Public Domain (WebP)",
};

export const CARD_BG_MYSTIC_MOUNTAIN: SiteAsset = {
  id: "card-bg-internet-mystic-mountain",
  src: "/images/cards/card-internet-mystic-mountain.webp",
  width: 720,
  height: 637,
  alt: "Infrared cosmic spire of Mystic Mountain illuminated by golden stars (NASA Hubble)",
  role: "tarot",
  source: "NASA / ESA / M. Livio & Hubble 20th Anniversary Team Public Domain (WebP)",
};

export const CARD_BG_SACRED_LOTUS: SiteAsset = {
  id: "card-bg-internet-sacred-lotus",
  src: "/images/cards/card-internet-sacred-lotus.webp",
  width: 720,
  height: 480,
  alt: "Radiant pink sacred lotus blossom emerging against dark tranquil shadow",
  role: "tarot",
  source: "Wikimedia Commons CC0 sacred lotus photograph (WebP)",
};

export const CARD_BG_AMETHYST_CLUSTER: SiteAsset = {
  id: "card-bg-internet-amethyst-cluster",
  src: "/images/cards/card-internet-amethyst-cluster.webp",
  width: 720,
  height: 480,
  alt: "Faceted violet amethyst crystal cluster catching warm ambient highlights",
  role: "tarot",
  source: "Crystal Mountain Museum / Wikimedia Commons Public Domain (WebP)",
};

export const CARD_BG_PILLARS_STARS: SiteAsset = {
  id: "card-bg-internet-pillars-stars",
  src: "/images/cards/card-internet-pillars-stars.webp",
  width: 640,
  height: 599,
  alt: "Pillars of Creation surrounded by golden starfield in deep cosmos (NASA Hubble)",
  role: "tarot",
  source: "NASA / ESA / Hubble Heritage Team Public Domain (WebP)",
};

export const CARD_BACKDROP_ASSETS: readonly SiteAsset[] = [
  CARD_BG_CARINA_CLIFFS,
  CARD_BG_LOTUS_PETALS,
  CARD_BG_MYSTIC_MOUNTAIN,
  CARD_BG_SACRED_LOTUS,
  CARD_BG_AMETHYST_MANDALA,
  CARD_BG_PILLARS_STARS,
  CARD_BG_CELESTIAL_MOON,
  CARD_BG_AMETHYST_CLUSTER,
  CARD_BG_GOLDEN_NEBULA,
];

export function getCardBackdrop(index: number): SiteAsset {
  const safeIdx =
    ((index % CARD_BACKDROP_ASSETS.length) + CARD_BACKDROP_ASSETS.length) %
    CARD_BACKDROP_ASSETS.length;
  return CARD_BACKDROP_ASSETS[safeIdx];
}

export const ARCHANA_GALLERY_ASSETS: readonly SiteAsset[] = [
  ARCHANA_PINK_SARI_READING,
  ARCHANA_LIFESTYLE_PORTRAIT,
  ARCHANA_READING_CARDS,
  ARCHANA_CONSULTATION_DESK,
  ARCHANA_IN_SESSION,
];

export const COMMUNITY_GALLERY_ASSETS: readonly SiteAsset[] = [
  APARIGRAHA_CHILDRENS_DAY_GIFTS,
  APARIGRAHA_CHILDRENS_DAY_GROUP,
  APARIGRAHA_DISTRIBUTION,
  APARIGRAHA_GROUP,
  APARIGRAHA_VOLUNTEERS,
  APARIGRAHA_CARE,
];

export const ASSET_MANIFEST: readonly SiteAsset[] = [
  OFFICIAL_LOGO,
  FAVICON_LOGO,
  LOTUS_SACRED_GEOMETRY,
  HERO_SACRED_LOTUS_BG,
  ARCHANA_MAROON_PORTRAIT,
  ARCHANA_BLUE_PORTRAIT,
  ARCHANA_PORTRAIT,
  ARCHANA_LIFESTYLE_PORTRAIT,
  ARCHANA_PINK_SARI_READING,
  ARCHANA_READING_CARDS,
  ARCHANA_CONSULTATION_DESK,
  ARCHANA_IN_SESSION,
  TAROT_CELESTIAL_ALTAR,
  APARIGRAHA_CHILDRENS_DAY_GIFTS,
  APARIGRAHA_CHILDRENS_DAY_GROUP,
  APARIGRAHA_OUTREACH,
  APARIGRAHA_DISTRIBUTION,
  APARIGRAHA_GROUP,
  APARIGRAHA_VOLUNTEERS,
  APARIGRAHA_CARE,
  TAROT_CRYSTALS,
  TAROT_READING,
  TAROT_CARD_STAR,
  TAROT_CARD_HIGH_PRIESTESS,
  TAROT_CARD_TWO_PENTACLES,
  TAROT_CARD_SIX_SWORDS,
  OG_IMAGE,
  POSTER_REFERENCE,
  PODCAST_THUMBNAIL,
  ...CARD_BACKDROP_ASSETS,
];
