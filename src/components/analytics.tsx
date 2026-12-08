"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { rememberUtm, track } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/**
 * Loads GA4, the Google Ads tag and the Meta pixel when their IDs are set, keeps UTM
 * parameters for forms, and fires whatsapp_click / call_click for every matching link.
 */
export function Analytics() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  // In-app navigations don't reload the page, so tell the Meta pixel about each new page.
  // (GA4 tracks these itself through enhanced measurement's history-change page views.)
  useEffect(() => {
    if (pathname === firstPath.current) return;
    firstPath.current = "";
    window.fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    rememberUtm();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const params = { link_url: href, page_path: window.location.pathname };
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", params);
      else if (href.startsWith("tel:")) track("call_click", params);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  const gtagId = GA_ID ?? ADS_ID;
  return (
    <>
      {gtagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${
              GA_ID ? `gtag('config','${GA_ID}');` : ""
            }${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}`}
          </Script>
        </>
      )}
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}

/** Fires package_view once when a package page loads. */
export function TrackPackageView({ slug, name }: { slug: string; name: string }) {
  useEffect(() => {
    track("package_view", { package_slug: slug, package_name: name });
  }, [slug, name]);
  return null;
}
