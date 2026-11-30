import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects and uses the information you share when requesting a Hajj quotation.`,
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
            When you request a quotation, we collect your name, email address and phone number, along with the package you
            enquired about. We do not collect payment information on this website.
          </p>
          <h2>How we use it</h2>
          <p>
            We use your details only to send you the package information you requested and to contact you about your Hajj or
            Umrah enquiry. We do not sell or share your information with third parties for marketing.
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
