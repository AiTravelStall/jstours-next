# jstours-next

Website for **J.S. Tours & Travels** (Haj, Umrah & Ziarath), Bangalore: premium Hajj 2027 packages, live at [jstours.com](https://www.jstours.com).

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4 and TypeScript. Every page is statically prerendered.

## Getting started

```bash
npm install
cp .env.example .env.local   # add your Resend API key
npm run dev                  # http://localhost:3000
```

`npm run build && npm run start` runs the production build.

## Where things live

| What | File |
| --- | --- |
| Company details, phone numbers, WhatsApp, navigation | `src/lib/site.ts` |
| Hajj packages, itineraries, hotels, inclusions, notes | `src/lib/packages.ts` |
| FAQs | `src/lib/faqs.ts` |
| Colours, fonts and design utilities | `src/app/globals.css` |
| Request Quotation popup | `src/components/quote.tsx` |
| Quotation emails (sent with Resend) | `src/app/actions/quote.ts`, `src/lib/email.ts` |
| Hajj guide text (page and PDF) | `src/lib/hajj-guide.ts` |
| Lead delivery (email, Google Sheet, WhatsApp alert) | `src/lib/leads.ts`, `docs/leads-sheet.gs` |
| Images | `public/images/` |

Prices are intentionally not shown on the site. Visitors use **Request Quotation** (name, email, phone). The pilgrim receives the package details by email and the team receives the lead.

## Hajj guide PDF

`public/guides/hajj-2027-day-by-day-guide.pdf` is printed from `/hajj-guide/day-by-day`. After changing the guide text, run `npm run build && npm run start`, then `npm run guide:pdf` in another terminal, and commit the new PDF.

## Environment variables

See `.env.example`:

- `RESEND_API_KEY`: API key from [resend.com](https://resend.com). Without it, leads are only logged to the server console (and the form shows an error in production).
- `QUOTE_FROM_EMAIL`: sender address on a domain verified in Resend.
- `QUOTE_TO_EMAIL`: comma-separated addresses that receive new leads.

## SEO

Per-page metadata and canonical URLs, JSON-LD (TravelAgency, TouristTrip, FAQPage, BreadcrumbList, ItemList), `sitemap.xml`, `robots.txt`, `llms.txt`, a generated Open Graph image and a web manifest.
