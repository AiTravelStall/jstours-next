import type { ImageKey } from "./images";

// Text from the J.S. Tours change list, section 9: an English translation of a Hajj al-Tamattu'
// chart in Roman Urdu (Hanafi method). Keep wording unchanged unless J.S. Tours approves.

export type Mark = "fard" | "wajib";
export type GuideStep = { text: string; mark?: Mark; mark2?: { at: string; mark: Mark }; substeps?: GuideStep[] };
export type GuideDay = {
  day: number;
  hijri: string;
  expected: string;
  title: string;
  steps: GuideStep[];
  note?: string;
  /** Illustration from the image placement guide (web page only, not the PDF). */
  image?: ImageKey;
};

export const guide = {
  title: "Your Hajj, day by day: the rites of Hajj al-Tamattu'",
  pdf: "/guides/hajj-2027-day-by-day-guide.pdf",
  talbiyah:
    "Labbayk Allahumma labbayk. Labbayka la sharika laka labbayk. Innal hamda wan-ni'mata laka wal-mulk. La sharika lak.",
  openingDua: {
    transliteration: "Rabbana wa arina manasikana wa tub 'alayna, innaka antat-Tawwabur-Rahim.",
    reference: "Al-Baqarah 2:128",
    meaning: "Our Lord, teach us how to worship You and accept our repentance. You alone accept repentance and You are the Most Merciful.",
  },
  footerNote:
    "These steps follow the Hanafi method. Our scholar explains each ritual at the pre-Hajj meeting in Bangalore.",
  key: [
    { mark: "fard" as const, label: "Fard", text: "if any one of these is missed, the Hajj is not valid." },
    { mark: "wajib" as const, label: "Wajib", text: "if any one of these is missed, a Dam (sacrifice) becomes wajib." },
  ],
};

export const guideDays: GuideDay[] = [
  {
    day: 1,
    hijri: "8 Dhul Hijjah",
    expected: "14 May 2027",
    title: "Ihram and Mina",
    image: "minaTents",
    steps: [
      {
        mark: "fard",
        text: "In your hotel room, put on Ihram. Pray 2 rak'ahs of nafl, make the intention for Hajj and recite the Talbiyah three times.",
      },
      { text: "Leave Makkah for Mina." },
      { text: "Pray Zuhr, Asr, Maghrib and Isha in Mina. Spend the time in worship, dua and tasbeeh." },
      { text: "Spend the night in Mina." },
    ],
  },
  {
    day: 2,
    hijri: "9 Dhul Hijjah",
    expected: "15 May 2027",
    title: "The Day of Arafah and Muzdalifah",
    image: "arafat",
    steps: [
      { text: "After Fajr in Mina, leave for Arafat before Zuhr." },
      { text: "In Arafat, pray Zuhr and Asr and stay busy in dua." },
      { mark: "fard", text: "Wuquf at Arafat: stand at Arafat. This is the heart of Hajj." },
      { text: "Make as much dua as you can." },
      { text: "Stay in Arafat until sunset. Do not pray Maghrib there. Leave for Muzdalifah." },
      { text: "In Muzdalifah, pray Maghrib and Isha together at Isha time, and collect 70 pebbles." },
      { text: "Spend the night in Muzdalifah." },
    ],
  },
  {
    day: 3,
    hijri: "10 Dhul Hijjah",
    expected: "16 May 2027",
    title: "Rami, Qurbani, Halq and Tawaf al-Ziyarah",
    steps: [
      { mark: "wajib", text: "Pray Fajr in Muzdalifah and stand in dua." },
      { text: "Leave for Mina shortly before sunrise, once the sky is light." },
      {
        text: "Do these three acts in this order:",
        substeps: [
          {
            mark: "wajib",
            text: "Throw 7 pebbles at the large Jamarah (Jamarat al-Aqabah) only. Do not make dua after it. You have from sunrise on the 10th until dawn (Subh Sadiq) on the 11th, at your own convenience. After this, give the Qurbani, then shave or trim.",
          },
          { mark: "wajib", text: "Give the Hajj Qurbani." },
          { mark: "wajib", text: "Once the Qurbani is confirmed, shave the head (Halq) or trim the hair (Qasr)." },
        ],
      },
      { text: "The restrictions of Ihram end. Take a bath and wear your normal clothes." },
      { mark: "fard", mark2: { at: "Sa'i", mark: "wajib" }, text: "Tawaf al-Ziyarah and Sa'i: go to Makkah to perform them." },
      { text: "Return to Mina and spend the night there." },
    ],
  },
  {
    day: 4,
    hijri: "11 Dhul Hijjah",
    expected: "17 May 2027",
    title: "Rami of the three Jamarat",
    steps: [
      {
        text: "After Zawal (midday), throw pebbles at all three Jamarat. You have from Zawal until dawn (Subh Sadiq) at your convenience. Complete the Rami before dawn, or a Dam becomes wajib.",
      },
      { mark: "wajib", text: "Small and middle Jamarah: 7 pebbles each, then make dua." },
      { mark: "wajib", text: "Large Jamarah: 7 pebbles. Do not make dua after it." },
      { text: "If you did not perform Tawaf al-Ziyarah and Sa'i on the 10th, do them today." },
      { text: "Spend the night in Mina." },
    ],
    note: "On the timing of Rami: on the 10th, the Sunnah time is before Zawal. From Zawal to Maghrib is permitted, and from Maghrib to dawn is makruh. On the 11th, 12th and 13th, the best time is from Zawal to sunset. From sunset to dawn is makruh.",
  },
  {
    day: 5,
    hijri: "12 Dhul Hijjah",
    expected: "18 May 2027",
    title: "The last Rami and the farewell Tawaf",
    steps: [
      { text: "After Zawal, throw pebbles at all three Jamarat, as on the 11th, before dawn." },
      { mark: "wajib", text: "Small and middle Jamarah: 7 pebbles each, then make dua." },
      { mark: "wajib", text: "Large Jamarah: 7 pebbles. Do not make dua after it." },
      { text: "If you did not perform Tawaf al-Ziyarah and Sa'i on the 10th or 11th, do them today, before Maghrib on the 12th." },
      { text: "If you stay in Mina on the 13th, throw pebbles at all three Jamarat after Zawal that day." },
      { text: "Alhamdulillah, your Hajj is complete. Hajj Mabroor Mubarak." },
      { mark: "wajib", text: "Before leaving Makkah, perform the farewell Tawaf (Tawaf al-Wida)." },
    ],
  },
];
