export const site = {
  name: "J.S. Tours & Travels",
  legalName: "J S Tours & Travels",
  tagline: "Haj, Umrah & Ziyarat",
  url: "https://www.jstours.com",
  description:
    "Govt. approved Hajj Group Organiser since 2006. Hajj 2027 packages of 13, 20 and 30 days with Fairmont Makkah, Biltmore Madinah and VIP Zone 1 tents. From ₹10,00,000.",
  hajjYear: "2027",
  hijriYear: "1448",
  servingSince: "2006",
  foundingDate: "2006-04",
  departure: "10 May 2027",
  bookBy: "28 January 2027",
  bookByIso: "2027-01-28",
  airline: "Saudi Airlines",
  tents: "VIP 'A' Category tents, Mina Zone 1",
  advance: 856000,
  registration: {
    short: "KA03760827",
    full: "KA03760827/Cat-II/28148/2027",
    category: "Category II, Experienced",
    certificateDate: "6 August 2026",
    ministryListDate: "26 September 2026",
  },
  certificate: "/hgo-certificate-2027.pdf",
  groupLeader: "Abdur Rahman",
  address: {
    street: "No. 9/1, Flat G-1A, Commerce House Building, Cunningham Road",
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560052",
    country: "IN",
  },
  // Commerce House, Cunningham Road
  geo: { latitude: 12.9868, longitude: 77.5944 },
  phone: { label: "+91 90199 11662", href: "tel:+919019911662", e164: "+919019911662" },
  whatsapp: "919019911662",
  emails: ["jshajumrah@gmail.com", "labbaikintl@gmail.com"],
  contacts: [
    { name: "J. Salim Shariff", phone: "98450 41337", href: "tel:+919845041337" },
    { name: "Abdur Rahman", phone: "98452 74640", href: "tel:+919845274640" },
    { name: "Wajid Shariff Akhil", phone: "98801 49740", href: "tel:+919880149740" },
  ],
  gstin: "29AAEFJ9746L1ZL",
  mapEmbed:
    "https://www.google.com/maps?q=Commerce+House,+Cunningham+Road,+Bangalore+560052&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Commerce+House+Cunningham+Road+Bangalore+560052",
} as const;

export const fullAddress = `${site.address.street}, ${site.address.locality} ${site.address.postalCode}`;

export function whatsappLink(message = "Assalamu alaikum, please send me details of your Hajj 2027 packages.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const nav = [
  { label: "Packages", href: "/hajj-packages-2027" },
  { label: "Hotels", href: "/hotels" },
  { label: "Hajj Guide", href: "/hajj-guide/day-by-day" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;
