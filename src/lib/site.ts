export const site = {
  name: "J.S. Tours & Travels",
  legalName: "J S Tours & Travels",
  tagline: "Haj, Umrah & Ziarath",
  url: "https://www.jstours.com",
  description:
    "J.S. Tours & Travels is a Bangalore-based Hajj Group Organiser approved by the Ministry of Minority Affairs, Govt of India, offering premium Hajj 2027 packages with Fairmont Makkah, The Biltmore (Ex. Oberoi) Madinah and VIP Tents 'A' Category Zone 1.",
  hajjYear: "2027",
  hijriYear: "1448",
  departure: "10th May 2027",
  airline: "Saudi Airlines",
  tents: "VIP Tents 'A' Category Zone 1",
  yearsOfService: "10+",
  address: {
    street: "#9/1, Cunningham Road, Flat G-1A, Commerce House Building",
    locality: "Bangalore",
    region: "Karnataka",
    postalCode: "560052",
    country: "IN",
  },
  phone: { label: "+91 80730 24103", href: "tel:+918073024103" },
  whatsapp: "918073024103",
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

export const fullAddress = `${site.address.street}, ${site.address.locality} - ${site.address.postalCode}, ${site.address.region}`;

export function whatsappLink(message = "Assalamu Alaikum, I would like to know more about your Hajj 2027 packages.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Hajj Packages", href: "/hajj-packages-2027" },
  { label: "Our Hotels", href: "/#hotels" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;
