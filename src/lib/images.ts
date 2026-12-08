// Site imagery from the J.S. Tours image placement guide (8 December 2026).
// The AI illustrations are generated images: people are fictional and landmark details are interpretations.
// Per the guide, label them as illustrations wherever they could look like a real J.S. Tours group or facility.

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position that keeps the subject (Kaaba, dome, tower, people) inside the crop. */
  position: string;
  /** Generated image; shown with a visible "Illustration" label when `label` is true. */
  illustration: true;
  label?: boolean;
};

export const images = {
  kaabaPortrait: {
    src: "/images/ai/kaaba-portrait.jpg",
    width: 1122,
    height: 1402,
    alt: "Illustration of the Kaaba at Masjid al-Haram in morning light, with pilgrims in the courtyard",
    position: "50% 62%",
    illustration: true,
  },
  greenDomePortrait: {
    src: "/images/ai/green-dome-portrait.jpg",
    width: 1122,
    height: 1402,
    alt: "Illustration of the Green Dome and minaret of Masjid an-Nabawi, Madinah",
    position: "45% 55%",
    illustration: true,
  },
  makkahClockTower: {
    src: "/images/ai/masjid-al-haram-clock-tower.jpg",
    width: 1672,
    height: 941,
    alt: "Illustration of Masjid al-Haram at blue hour, with the Kaaba and the Makkah Clock Tower",
    position: "52% 50%",
    illustration: true,
  },
  madinahCourtyard: {
    src: "/images/ai/madinah-courtyard-umbrellas.jpg",
    width: 1672,
    height: 941,
    alt: "Illustration of the courtyard of Masjid an-Nabawi under its open umbrellas, with the Green Dome beyond",
    position: "55% 68%",
    illustration: true,
  },
  kaabaDusk: {
    src: "/images/ai/kaaba-dusk.jpg",
    width: 1672,
    height: 941,
    alt: "Illustration of the Kaaba at dusk, surrounded by pilgrims performing Tawaf",
    position: "50% 55%",
    illustration: true,
  },
  minaTents: {
    src: "/images/ai/mina-tent-city.jpg",
    width: 1672,
    height: 941,
    alt: "Illustration of the tent city of Mina beneath rocky hills",
    position: "50% 55%",
    illustration: true,
    label: true,
  },
  arafat: {
    src: "/images/ai/arafat-jabal-al-rahmah.jpg",
    width: 1672,
    height: 941,
    alt: "Illustration of pilgrims at Jabal al-Rahmah on the plain of Arafat",
    position: "55% 50%",
    illustration: true,
    label: true,
  },
  hajjEssentials: {
    src: "/images/ai/hajj-essentials.jpg",
    width: 1536,
    height: 1024,
    alt: "Illustration of Hajj travel essentials: Ihram towels, a passport wallet, prayer beads, a notebook and a prayer mat",
    position: "50% 50%",
    illustration: true,
  },
  pilgrimCare: {
    src: "/images/ai/pilgrims-courtyard.jpg",
    width: 1536,
    height: 1024,
    alt: "Illustration of an elderly pilgrim walking with family through the courtyard of Masjid an-Nabawi",
    position: "50% 60%",
    illustration: true,
    label: true,
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
