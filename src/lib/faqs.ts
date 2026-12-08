export type Faq = { q: string; a: string; link?: { href: string; label: string } };

export const faqs: Faq[] = [
  {
    q: "Is J.S. Tours & Travels a Government-approved Hajj Group Organiser?",
    a: "Yes. The Ministry of Minority Affairs, Govt. of India, has issued us a Certificate of Eligibility as a Haj Group Organiser for Haj 2027, Reg. No. KA03760827/Cat-II/28148/2027. We are also listed in the Ministry's notice on the selection of HGOs for Haj 2027, dated 26 September 2026.",
  },
  {
    q: "Which package should I choose?",
    a: "Signature 20 gives you six nights at Hotel Fairmont Makkah and four at Hotel Biltmore (Ex-Oberoi) Madinah, and suits most families. Platinum 13 is the shortest, with no Aziziya stay. Gold 30 gives you the longest time in Makkah and Madinah.",
  },
  {
    q: "Which hotels does each package use?",
    a: "Platinum 13: Makkah Hotel (formerly Makkah Hilton), Hotel Fairmont Makkah, Hotel Biltmore (Ex-Oberoi) Madinah. Signature 20: Aziziya Hotel, Hotel Fairmont Makkah, Hotel Biltmore (Ex-Oberoi) Madinah. Gold 30: Aziziya Hotel, Hotel Makkah Tower, Hotel Madina Hilton.",
  },
  {
    q: "How many people share a room in Aziziya?",
    a: "4 or 5 to a room, on every package with an Aziziya stay. A twin room in Aziziya costs SAR 4,000 extra per person. This applies even if you book the 2-sharing price.",
  },
  {
    q: "When do we fly, and from where?",
    a: "Saudi Airlines, direct from Bengaluru to Jeddah on 10 May 2027. The return flight leaves from Madinah or Jeddah. Airport transfers are included.",
  },
  {
    q: "What are the expected Hajj 2027 dates?",
    a: "8 Dhul Hijjah is expected on 14 May 2027 and the Day of Arafah on 15 May 2027, subject to moon sighting.",
  },
  {
    q: "What tents do you provide in Mina?",
    a: "VIP 'A' category tents in Zone 1, on every package.",
  },
  {
    q: "Is Kidana available?",
    a: "Saudi authorities do not currently allow Kidana bookings for Indian nationals. If they approve it, we will reserve on request.",
  },
  {
    q: "Is Qurbani included?",
    a: "No. We arrange it on request for SAR 750 per person.",
  },
  {
    q: "What is included in the price?",
    a: "Hajj visa, travel insurance, return flights with transfers, hotels, VIP tents, three buffet meals a day, unlimited laundry, Ziyarat by A/C coach, a group leader, a doctor with the group, 5 litres of Zamzam and a Hajj kit.",
  },
  {
    q: "What taxes apply?",
    a: "GST at 5% and TCS at 2% on the package price.",
  },
  {
    q: "How do I book, and what do I pay?",
    a: "An advance of ₹8,56,000 per person with your original passport and 3 photos on a white background. Full payment one month before departure. We also need your PAN card copy, email and phone number.",
  },
  {
    q: "What is the last date to book?",
    a: "28 January 2027. Saudi Arabia sets this as the deadline for uploading pilgrim data, and seats close earlier if they sell out.",
  },
  {
    q: "What is your refund policy?",
    a: "Before your Hajj visa is granted, we deduct ₹50,000 per person and refund the rest. After the visa is granted, we deduct ₹1,00,000 per person. From 45 days before departure (26 March 2027), there is no refund.",
    link: { href: "/refund-policy", label: "Read the full refund policy" },
  },
  {
    q: "Which documents and vaccines do I need?",
    a: "A machine-readable passport valid until at least 31 December 2027, 3 photos on a white background, your PAN card, and the meningococcal ACWY vaccination, which Saudi Arabia makes mandatory for Hajj.",
  },
  {
    q: "Do women need a mahram?",
    a: "Yes. We do not accept women travelling without a mahram.",
  },
  {
    q: "Do you support elderly pilgrims?",
    a: "A doctor travels with the group and we arrange rooms near the lift on request. Please bring a wheelchair from Bangalore or buy one in Saudi Arabia.",
  },
  {
    q: "Is there training before Hajj?",
    a: "Yes. About a month before departure we hold a pre-Hajj meeting in Bangalore. A scholar explains every ritual, followed by lunch.",
  },
  {
    q: "Who leads the group?",
    a: "Abdur Rahman, a partner at J.S. Tours with over 20 years of Hajj experience, travels with the group from Bangalore and back.",
  },
  {
    q: "How do I pay safely?",
    a: "We share bank details only on a verified call from our office numbers. Never pay anyone who contacts you from another number.",
  },
];

// Home page preview: approval, packages and hotels, Aziziya rooms, payment, women and mahram, documents.
export const homeFaqs = [0, 2, 3, 11, 15, 14].map((i) => faqs[i]);
