export type HotelId = "fairmont" | "biltmore" | "makkah-tower" | "madina-hilton" | "aziziya" | "makkah-hotel";

export type Hotel = {
  id: HotelId;
  name: string;
  city: "Makkah" | "Madinah";
  summary: string;
  image: string;
};

export const hotels: Record<HotelId, Hotel> = {
  fairmont: {
    id: "fairmont",
    name: "Hotel Fairmont Makkah",
    city: "Makkah",
    summary:
      "Part of the Abraj Al Bait (Makkah Clock Tower) complex directly overlooking Masjid al-Haram, one of the closest five-star addresses to the Haram.",
    image: "/images/makkah-clock-tower.jpg",
  },
  biltmore: {
    id: "biltmore",
    name: "Hotel Biltmore (Ex. Oberoi) Madinah",
    city: "Madinah",
    summary:
      "The former Oberoi Madinah, a five-star hotel in the central area beside Masjid an-Nabawi, so you are moments from the Prophet's Mosque for every prayer.",
    image: "/images/masjid-nabawi.jpg",
  },
  "makkah-tower": {
    id: "makkah-tower",
    name: "Hotel Makkah Tower (Ex. Hilton)",
    city: "Makkah",
    summary: "Five-star accommodation in Makkah's central area, close to Masjid al-Haram.",
    image: "/images/kaaba.jpg",
  },
  "madina-hilton": {
    id: "madina-hilton",
    name: "Hotel Madina Hilton",
    city: "Madinah",
    summary: "Five-star accommodation in the central area near Masjid an-Nabawi.",
    image: "/images/masjid-nabawi.jpg",
  },
  aziziya: {
    id: "aziziya",
    name: "Aziziya Hotel",
    city: "Makkah",
    summary: "Fully furnished accommodation in Aziziya, close to Mina, for the days before and after Hajj.",
    image: "/images/kaaba.jpg",
  },
  "makkah-hotel": {
    id: "makkah-hotel",
    name: "Makkah Hotel",
    city: "Makkah",
    summary: "Five-star stay in Makkah before the days of Hajj.",
    image: "/images/kaaba.jpg",
  },
};

export type ItineraryStop = {
  dates: string;
  stay: string;
  days?: string;
  hotel?: HotelId;
  isHajj?: boolean;
};

export type HajjPackage = {
  slug: string;
  name: string;
  brochureTitle: string;
  badge?: string;
  duration: string;
  departure: string;
  return: string;
  image: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  itinerary: ItineraryStop[];
  keyHotels: HotelId[];
};

export const packages: HajjPackage[] = [
  {
    slug: "short-platinum-non-shifting",
    name: "Short Platinum Non Shifting Package",
    brochureTitle: "Super Deluxe 13 Days Non Shifting Package",
    badge: "Most Exclusive",
    duration: "13 to 14 Days",
    departure: "10th May 2027",
    return: "23rd May 2027",
    image: "/images/kaaba.jpg",
    summary:
      "Our most exclusive Hajj: no shifting to Aziziya. Stay in Makkah, perform the 5 days of Hajj from VIP 'A' Category Zone 1 tents, then Hotel Fairmont and Hotel Biltmore (Ex. Oberoi) in Madinah.",
    seoTitle: "Short Non-Shifting Hajj Package 2027 from Bangalore | 13 Days",
    seoDescription:
      "Super Deluxe 13–14 day non-shifting Hajj 2027 package from Bangalore. Saudi Airlines, VIP Tents 'A' Category Zone 1, Hotel Fairmont Makkah and Hotel Biltmore (Ex. Oberoi) Madinah. Request a quotation.",
    itinerary: [
      { dates: "10 May to 14 May", stay: "Stay in Makkah Hotel", days: "04 Days", hotel: "makkah-hotel" },
      { dates: "14 May to 18 May", stay: "5 Days of Hajj", days: "05 Days", isHajj: true },
      { dates: "18 May to 20 May", stay: "Hotel Fairmont", days: "02 Days", hotel: "fairmont" },
      { dates: "20 May to 23 May", stay: "Hotel Biltmore (Ex. Oberoi)", days: "03 Days", hotel: "biltmore" },
    ],
    keyHotels: ["fairmont", "biltmore"],
  },
  {
    slug: "deluxe-platinum-20-days",
    name: "Deluxe Platinum Package",
    brochureTitle: "Deluxe 20 Days Package",
    badge: "Fairmont & Biltmore",
    duration: "20 to 21 Days",
    departure: "10th May 2027",
    return: "30th May 2027",
    image: "/images/masjid-nabawi.jpg",
    summary:
      "Twenty days with six nights at Hotel Fairmont, steps from Masjid al-Haram, and four nights at Hotel Biltmore (Ex. Oberoi) beside Masjid an-Nabawi, with VIP 'A' Category Zone 1 tents in Mina.",
    seoTitle: "Deluxe Platinum Hajj Package 2027 from Bangalore | 20 Days",
    seoDescription:
      "Deluxe Platinum 20–21 day Hajj 2027 package from Bangalore with Hotel Fairmont Makkah, Hotel Biltmore (Ex. Oberoi) Madinah, Saudi Airlines and VIP Tents 'A' Category Zone 1. Request a quotation.",
    itinerary: [
      { dates: "10 May to 14 May", stay: "Aziziya Hotel", days: "04 Days", hotel: "aziziya" },
      { dates: "14 May to 18 May", stay: "5 Days of Hajj", days: "05 Days", isHajj: true },
      { dates: "18 May to 20 May", stay: "Aziziya Hotel", days: "02 Days", hotel: "aziziya" },
      { dates: "20 May to 26 May", stay: "Hotel Fairmont", days: "06 Days", hotel: "fairmont" },
      { dates: "26 May to 30 May", stay: "Hotel Biltmore (Ex. Oberoi)", days: "04 Days", hotel: "biltmore" },
    ],
    keyHotels: ["fairmont", "biltmore"],
  },
  {
    slug: "normal-golden-30-days",
    name: "Normal Golden Package",
    brochureTitle: "30 to 32 Days Package",
    duration: "30 to 32 Days",
    departure: "10th May 2027",
    return: "13th June 2027",
    image: "/images/makkah-clock-tower.jpg",
    summary:
      "An unhurried month in the Haramain: fourteen days at Hotel Makkah Tower (Ex. Hilton) and nine days at Hotel Madina Hilton, with VIP 'A' Category Zone 1 tents for the 5 days of Hajj.",
    seoTitle: "30 Days Hajj Package 2027 from Bangalore | Normal Golden",
    seoDescription:
      "Normal Golden 30–32 day Hajj 2027 package from Bangalore with Hotel Makkah Tower (Ex. Hilton), Hotel Madina Hilton, Saudi Airlines and VIP Tents 'A' Category Zone 1. Request a quotation.",
    itinerary: [
      { dates: "10 May to 14 May", stay: "Aziziya Hotel", days: "04 Days", hotel: "aziziya" },
      { dates: "14 May to 18 May", stay: "5 Days of Hajj", days: "05 Days", isHajj: true },
      { dates: "18 May to 20 May", stay: "Aziziya Hotel", days: "02 Days", hotel: "aziziya" },
      { dates: "20 May to 4 June", stay: "Hotel Makkah Tower (Ex. Hilton)", days: "14 Days", hotel: "makkah-tower" },
      { dates: "4 June to 12 June", stay: "Stay in Hotel Madina Hilton", days: "09 Days", hotel: "madina-hilton" },
    ],
    keyHotels: ["makkah-tower", "madina-hilton"],
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export const inclusions = [
  "Hajj Visa Endorsement",
  "G Class Return Air Ticket",
  "Fully furnished accommodation at Aziziya, 5 Star Hotels at Makkah and Madina",
  "Food: Buffet with International Standards served throughout the Period",
  "Laundry: Unlimited Laundry services",
  "Ziyarath: Holy places in Makkah & Madinah by A/C Coach with Scholar guidance",
  "Assistance: The Group Leader will be accompanied with Haji's for entire Journey",
  "Zam Zam Water can of 5 Litres for each Haji",
  "Haj Travel Kits",
  "Transportation from Mina to Makkah for Ziyarat by A/C Coach",
] as const;

export const importantNotes = [
  "The Flight Dates, Hotels are subject to change as per availability.",
  "Business Class Air Ticket available at additional cost per person, subject to availability.",
  "Individual Travel by Car should be borne by Hajis as per Haj Ministry of Transportation rates.",
  "Hajis intending to travel should submit their Original Passports along with 3 Photos each (White Background) with the advance amount.",
  "Full payments One Month prior to the departure.",
  "Hajis should submit their Pan Card Copies, Email IDs and Contact Details.",
] as const;

export const addOns = [
  { title: "Business Class", text: "Business Class in Saudi Airlines, if available, at an extra cost per person." },
  { title: "Kidana Upgrade", text: "Kidana accommodation in Mina at an extra cost per person." },
  { title: "Private GMC for Hajj", text: "Separate GMC transport for the 5 Days of Hajj at an extra cost." },
] as const;

export const commonFacts = [
  { label: "Departure", value: "10th May 2027" },
  { label: "Flight", value: "Saudi Airlines" },
  { label: "Mina Tents", value: "VIP 'A' Category Zone 1" },
  { label: "Sharing", value: "2, 3 or 4 in a room" },
] as const;
