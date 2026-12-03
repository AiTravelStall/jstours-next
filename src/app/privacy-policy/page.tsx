import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects and uses the information you share when you enquire about Hajj.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Privacy Policy", href: "/privacy-policy" }]} title="Privacy Policy" />
      <section className="py-16">
        <div className="container-x max-w-3xl space-y-6 leading-relaxed text-muted [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-green-900">
          <p>
            {site.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what we collect when you use{" "}
            {site.url.replace("https://", "")} and how we use it.
          </p>
          <h2>Information we collect</h2>
          <p>
            When you send an enquiry, we collect your name and WhatsApp number, and, if you choose to give them, your email
            address, the package you are interested in and the number of travellers. We also record the page you enquired
            from and the advertising campaign that brought you to us, if any. We do not collect payment information on this
            website.
          </p>
          <h2>How we use it</h2>
          <p>
            We use your details only to send you the package information you requested and to contact you about your Hajj or
            Umrah enquiry. We do not sell or share your information with third parties for marketing.
          </p>
          <h2>Analytics and advertising</h2>
          <p>
            We use Google Analytics, the Google Ads tag and the Meta pixel to understand how visitors use the site and to show
            our ads to people who have visited it. These services set cookies in your browser. You can block or delete these
            cookies in your browser settings.
          </p>
          <h2>Payments and security</h2>
          <p>
            We never request payment through this website, email links or unknown numbers. Bank and payment details are shared
            only over a verified call from our office numbers listed on the contact page.
          </p>
          <h2>Your choices</h2>
          <p>
            You may ask us to update or delete your information at any time by writing to {site.emails[0]}.
          </p>
        </div>
      </section>
    </>
  );
}
