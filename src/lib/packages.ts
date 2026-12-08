import type { ImageKey } from "./images";

export type HotelId = "fairmont" | "biltmore" | "makkah-tower" | "madina-hilton" | "aziziya" | "makkah-hotel";

export type HotelPhoto = {
  src: string;
  alt: string;
  /** Rights holder, shown as a caption. */
  credit: string;
  /** CSS object-position that keeps the building in frame when cropped. */
  position: string;
  /** Licence page for openly licensed photos, linked from the credit. */
  creditUrl?: string;
  /** Shown on the photo when it shows the area rather than the hotel itself. */
  note?: string;
};

export type Hotel = {
  id: HotelId;
  name: string;
  city: "Makkah" | "Madinah";
  summary: string;
  /** Official exterior photo (Aziziya: a licensed photo of the area until the building is confirmed). */
  photo?: HotelPhoto;
};


export const hotels: Record<HotelId, Hotel> = {
  fairmont: {
    id: "fairmont",
    name: "Hotel Fairmont Makkah",
    city: "Makkah",
    summary: "In the Abraj Al Bait (Makkah Clock Tower) complex facing Masjid al-Haram.",
    photo: {
      src: "/images/hotels/10-fairmont-makkah-exterior.jpg",
      alt: "The Makkah Clock Royal Tower, home of Hotel Fairmont Makkah, rising above Masjid al-Haram at sunset",
      credit: "Fairmont Makkah Clock Royal Tower",
      position: "50% 25%",
    },
  },
  biltmore: {
    id: "biltmore",
    name: "Hotel Biltmore (Ex-Oberoi), Madinah",
    city: "Madinah",
    summary: "Beside Masjid an-Nabawi.",
    photo: {
      src: "/images/hotels/14-biltmore-madinah-exterior.jpg",
      alt: "The Biltmore (Ex-Oberoi) hotel building beside the minarets and courtyard of Masjid an-Nabawi, Madinah, at dusk",
      credit: "The Biltmore Al Madinah",
      position: "70% 50%",
    },
  },
  "makkah-hotel": {
    id: "makkah-hotel",
    name: "Makkah Hotel (formerly Makkah Hilton)",
    city: "Makkah",
    summary: "Your stay in Makkah before Hajj on Platinum 13.",
    photo: {
      src: "/images/hotels/11-makkah-hotel-exterior.jpg",
      alt: "Exterior of Makkah Hotel behind the domes and minarets of Masjid al-Haram",
      credit: "Makkah Hotel",
      position: "50% 60%",
    },
  },
  "makkah-tower": {
    id: "makkah-tower",
    name: "Hotel Makkah Tower (formerly Hilton)",
    city: "Makkah",
    summary: "Two weeks in Makkah after Hajj on Gold 30.",
    photo: {
      src: "/images/hotels/12-makkah-towers-exterior.jpg",
      alt: "The fountain courtyard of Makkah Towers, looking towards Masjid al-Haram",
      credit: "Makkah Towers",
      position: "50% 50%",
    },
  },
  "madina-hilton": {
    id: "madina-hilton",
    name: "Hotel Madina Hilton",
    city: "Madinah",
    summary: "Eight nights in Madinah on Gold 30.",
    photo: {
      src: "/images/hotels/13-madinah-hilton-exterior.jpg",
      alt: "Exterior of Madinah Hilton at night, with a minaret of Masjid an-Nabawi in the distance",
      credit: "Madinah Hilton",
      position: "60% 50%",
    },
  },
  aziziya: {
    id: "aziziya",
    name: "Aziziya Hotel",
    city: "Makkah",
    summary: "Before and after the 5 days of Hajj on Signature 20 and Gold 30. Rooms shared 4 or 5 to a room.",
    photo: {
      src: "/images/hotels/15-aziziya-district.jpg",
      alt: "A street in Al Aziziyah, Makkah, lined with hotel towers and palm trees",
      credit: "Adeeb Atwan, CC BY 3.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Al_Aziziyah,_Mecca_Saudi_Arabia_-_panoramio_(1).jpg",
      position: "50% 45%",
      note: "Aziziya area · building to be confirmed",
    },
  },
};

// Where each hotel is and how rooms are shared, for the hotels page. Location text is from the change list.
export const hotelDetails: Record<HotelId, { location: string; sharing: string }> = {
  fairmont: {
    location: "In the Abraj Al Bait (Makkah Clock Tower) complex, facing Masjid al-Haram.",
    sharing: "4, 3 or 2 sharing, as you book.",
  },
  biltmore: { location: "Beside Masjid an-Nabawi, Madinah.", sharing: "4, 3 or 2 sharing, as you book." },
  "makkah-hotel": { location: "Makkah. Your stay before the 5 days of Hajj on Platinum 13.", sharing: "4, 3 or 2 sharing, as you book." },
  "makkah-tower": { location: "Makkah. Two weeks after Hajj on Gold 30.", sharing: "4, 3 or 2 sharing, as you book." },
  "madina-hilton": { location: "Madinah. Eight nights on Gold 30.", sharing: "4, 3 or 2 sharing, as you book." },
  aziziya: {
    location: "Aziziya, Makkah, close to Mina. Before and after the 5 days of Hajj. Building to be confirmed.",
    sharing: "Shared 4 or 5 to a room, whatever sharing you book in the hotels. A twin room costs SAR 4,000 extra per person.",
  },
};

/** Which packages use a hotel, and on which dates. */
export function staysAt(id: HotelId) {
  return packages.flatMap((p) =>
    p.itinerary.filter((s) => s.hotel === id).map((s) => ({ pkg: p, dates: s.dates })),
  );
}

export type ItineraryStop = {
  dates: string;
  stay: string;
  city: "Makkah" | "Madinah" | "Mina and Arafat";
  hotel?: HotelId;
  isHajj?: boolean;
};

export type Prices = { quad: number; triple: number; double: number };

export type HajjPackage = {
  slug: string;
  oldSlug: string;
  name: string;
  recommended?: boolean;
  duration: string;
  dates: string;
  departure: string;
  return: string;
  aziziya: boolean;
  prices: Prices;
  /** Header and card image, from the image placement guide. */
  image: ImageKey;
  cardText: string;
  h1: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  makkahBefore: string;
  makkahAfter: string;
  madinah: string;
  itinerary: ItineraryStop[];
  keyHotels: HotelId[];
};

const hajjStop: ItineraryStop = { dates: "14 to 18 May", stay: "5 days of Hajj", city: "Mina and Arafat", isHajj: true };

export const packages: HajjPackage[] = [
  {
    slug: "platinum-13-days",
    oldSlug: "short-platinum-non-shifting",
    name: "Platinum 13",
    duration: "13 to 14 days",
    dates: "10 to 23 May 2027",
    departure: "10 May 2027",
    return: "23 May 2027",
    aziziya: false,
    prices: { quad: 1500000, triple: 1650000, double: 2000000 },
    image: "makkahClockTower",
    cardText:
      "13 to 14 days, 10 to 23 May. No Aziziya stay. Makkah Hotel before Hajj, Hotel Fairmont after, Hotel Biltmore (Ex-Oberoi) in Madinah.",
    h1: "Platinum 13: Hajj 2027 in 13 days, with no Aziziya stay",
    summary:
      "The shortest package. You stay at Makkah Hotel before Hajj, Hotel Fairmont in the Makkah Clock Tower after Hajj, and Hotel Biltmore (Ex-Oberoi) beside Masjid an-Nabawi in Madinah.",
    seoTitle: "Platinum 13-Day Hajj Package 2027 from Bangalore | J.S. Tours",
    seoDescription:
      "13 days, no Aziziya stay. Makkah Hotel, Fairmont Makkah and Biltmore (Ex-Oberoi) Madinah. VIP Zone 1 tents. From ₹15,00,000 + GST and TCS.",
    makkahBefore: "Makkah Hotel (formerly Makkah Hilton)",
    makkahAfter: "Hotel Fairmont Makkah, 18 to 20 May",
    madinah: "Hotel Biltmore (Ex-Oberoi), 20 to 23 May",
    itinerary: [
      { dates: "10 to 14 May", stay: "Makkah Hotel (formerly Makkah Hilton)", city: "Makkah", hotel: "makkah-hotel" },
      hajjStop,
      { dates: "18 to 20 May", stay: "Hotel Fairmont Makkah", city: "Makkah", hotel: "fairmont" },
      { dates: "20 to 23 May", stay: "Hotel Biltmore (Ex-Oberoi)", city: "Madinah", hotel: "biltmore" },
    ],
    keyHotels: ["fairmont", "biltmore"],
  },
  {
    slug: "signature-20-days",
    oldSlug: "deluxe-platinum-20-days",
    name: "Signature 20",
    recommended: true,
    duration: "20 to 21 days",
    dates: "10 to 30 May 2027",
    departure: "10 May 2027",
    return: "30 May 2027",
    aziziya: true,
    prices: { quad: 1125000, triple: 1225000, double: 1325000 },
    image: "madinahCourtyard",
    cardText:
      "20 to 21 days, 10 to 30 May. Six nights at Hotel Fairmont in the Makkah Clock Tower and four at Hotel Biltmore (Ex-Oberoi) beside Masjid an-Nabawi.",
    h1: "Signature 20: six nights at the Fairmont, four at the Biltmore (Ex-Oberoi)",
    summary:
      "Our recommended package. After the 5 days of Hajj and two nights in Aziziya, you move to Hotel Fairmont in the Makkah Clock Tower for six nights, then to Hotel Biltmore (Ex-Oberoi) beside Masjid an-Nabawi for four. The same hotels as Platinum 13, for longer, at a lower price.",
    seoTitle: "Signature 20-Day Hajj Package 2027 from Bangalore | J.S. Tours",
    seoDescription:
      "20 days with six nights at Fairmont Makkah and four at Biltmore (Ex-Oberoi) Madinah. VIP Zone 1 tents. From ₹11,25,000 + GST and TCS.",
    makkahBefore: "Aziziya Hotel",
    makkahAfter: "Aziziya Hotel 18 to 20 May, then Hotel Fairmont Makkah 20 to 26 May",
    madinah: "Hotel Biltmore (Ex-Oberoi), 26 to 30 May",
    itinerary: [
      { dates: "10 to 14 May", stay: "Aziziya Hotel", city: "Makkah", hotel: "aziziya" },
      hajjStop,
      { dates: "18 to 20 May", stay: "Aziziya Hotel", city: "Makkah", hotel: "aziziya" },
      { dates: "20 to 26 May", stay: "Hotel Fairmont Makkah", city: "Makkah", hotel: "fairmont" },
      { dates: "26 to 30 May", stay: "Hotel Biltmore (Ex-Oberoi)", city: "Madinah", hotel: "biltmore" },
    ],
    keyHotels: ["fairmont", "biltmore"],
  },
  {
    slug: "gold-30-days",
    oldSlug: "normal-golden-30-days",
    name: "Gold 30",
    duration: "30 to 32 days",
    dates: "10 May to 13 June 2027",
    departure: "10 May 2027",
    return: "13 June 2027",
    aziziya: true,
    prices: { quad: 1000000, triple: 1050000, double: 1100000 },
    image: "kaabaDusk",
    cardText:
      "30 to 32 days, 10 May to 13 June. Two weeks at Hotel Makkah Tower and eight nights at Hotel Madina Hilton.",
    h1: "Gold 30: a longer stay in Makkah and Madinah",
    summary:
      "For pilgrims who want more time in the Haramain. Two weeks at Hotel Makkah Tower after Hajj and eight nights at Hotel Madina Hilton, with check-out on the morning of 13 June for the flight home.",
    seoTitle: "Gold 30-Day Hajj Package 2027 from Bangalore | J.S. Tours",
    seoDescription:
      "30 to 32 days. Two weeks at Hotel Makkah Tower, eight nights at Madina Hilton. VIP Zone 1 tents. From ₹10,00,000 + GST and TCS.",
    makkahBefore: "Aziziya Hotel",
    makkahAfter: "Aziziya Hotel 18 to 20 May, then Hotel Makkah Tower (formerly Hilton) 20 May to 4 June",
    madinah: "Hotel Madina Hilton, 4 June to check-out on the morning of 13 June",
    itinerary: [
      { dates: "10 to 14 May", stay: "Aziziya Hotel", city: "Makkah", hotel: "aziziya" },
      hajjStop,
      { dates: "18 to 20 May", stay: "Aziziya Hotel", city: "Makkah", hotel: "aziziya" },
      { dates: "20 May to 4 June", stay: "Hotel Makkah Tower (formerly Hilton)", city: "Makkah", hotel: "makkah-tower" },
      { dates: "4 to 13 June", stay: "Hotel Madina Hilton (check-out morning of 13 June)", city: "Madinah", hotel: "madina-hilton" },
    ],
    keyHotels: ["makkah-tower", "madina-hilton"],
  },
];

export function getPackage(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export const fromPrice = Math.min(...packages.map((p) => p.prices.quad));

export const sharing = [
  { key: "quad", label: "4 sharing" },
  { key: "triple", label: "3 sharing" },
  { key: "double", label: "2 sharing" },
] as const;

export const taxNote = "Prices are per person, plus 5% GST and 2% TCS.";

export const aziziyaNote =
  "Aziziya rooms are shared 4 or 5 to a room, whatever sharing you book in the hotels. A twin room in Aziziya costs SAR 4,000 extra per person, including for pilgrims on the 2-sharing price.";

export const included = [
  "Hajj visa endorsement",
  "Travel insurance",
  "Return economy flights on Saudi Airlines, with airport transfers",
  "Hotels as listed for each package",
  "VIP 'A' Category tents in Mina, Zone 1, for the 5 days of Hajj",
  "Three meals a day (breakfast, lunch and dinner), hotel buffet of Indian and international dishes",
  "Unlimited laundry",
  "Ziyarat of holy places in Makkah and Madinah by A/C coach",
  "A/C coach from Mina to Makkah",
  "Group leader for the full journey: Abdur Rahman, partner, with over 20 years of Hajj experience",
  "A doctor travels with the group",
  "5 litres of Zamzam and a Hajj travel kit per pilgrim",
  "Pre-Hajj meeting in Bangalore about a month before departure: a scholar explains every ritual, followed by lunch",
] as const;

export const notIncluded = [
  "GST 5% and TCS 2%",
  "Qurbani: SAR 750 per person, arranged on request",
  "Twin room in Aziziya: SAR 4,000 per person",
  "Business Class: ₹95,000 per person, subject to availability",
  "Kidana tents: Saudi authorities do not currently allow Kidana bookings for Indian nationals. J.S. Tours will reserve if approval comes",
  "Private car for the 5 days of Hajj: at Saudi Ministry of Hajj transport rates",
  "Wheelchair: bring one from Bangalore or buy one in Saudi Arabia",
  "Personal expenses and excess baggage",
] as const;

// Short labels in the same order, for the 2-column grid on phones (design fix P5).
export const includedShort = [
  "Hajj visa",
  "Travel insurance",
  "Saudi Airlines flights",
  "Hotels as listed",
  "VIP Zone 1 tents",
  "3 buffet meals a day",
  "Unlimited laundry",
  "Ziyarat by A/C coach",
  "A/C coach Mina to Makkah",
  "Group leader, 20+ years",
  "Doctor with the group",
  "Zamzam and Hajj kit",
  "Pre-Hajj meeting",
] as const;

export const notIncludedShort = [
  "GST 5% and TCS 2%",
  "Qurbani: SAR 750",
  "Aziziya twin: SAR 4,000",
  "Business Class: ₹95,000",
  "Kidana (not allowed now)",
  "Private car (Ministry rates)",
  "Wheelchair",
  "Personal expenses, excess baggage",
] as const;

export function extrasFor(pkg: HajjPackage) {
  return [
    { title: "Qurbani", price: "SAR 750 per person", text: "Arranged on request." },
    ...(pkg.aziziya
      ? [{ title: "Twin room in Aziziya", price: "SAR 4,000 per person", text: "Applies on the 2-sharing price too." }]
      : []),
    { title: "Business Class", price: "₹95,000 per person", text: "Saudi Airlines, subject to availability." },
    {
      title: "Kidana tents",
      price: "Not available now",
      text: "Saudi authorities do not currently allow Kidana bookings for Indian nationals. We will reserve if approval comes.",
    },
    { title: "Private car for the 5 days of Hajj", price: "Ministry rates", text: "At Saudi Ministry of Hajj transport rates." },
  ];
}

export const bookingSteps = [
  { title: "Enquire", text: "WhatsApp or call +91 90199 11662, or fill the form. We reply the same day." },
  { title: "Choose", text: "Visit our Cunningham Road office or speak with us on a call to pick your package and room sharing." },
  {
    title: "Reserve your seat",
    text: "Pay the advance of ₹8,56,000 per person and hand over your original passport (valid until at least 31 December 2027) and 3 photos on a white background.",
  },
  { title: "Complete payment", text: "Full payment one month before departure. Share your PAN card copy, email and phone number." },
  { title: "Prepare", text: "Attend our pre-Hajj meeting in Bangalore and get your meningococcal vaccination. Depart on 10 May 2027." },
] as const;
