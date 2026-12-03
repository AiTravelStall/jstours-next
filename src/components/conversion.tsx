"use client";

import { useEffect } from "react";
import { consumeConversion, track } from "@/lib/track";

/** Fires form_submit on the thank-you page, once per successful form (not on reloads or direct visits). */
export function ConversionTracker() {
  useEffect(() => {
    const c = consumeConversion();
    if (c) track("form_submit", { form_name: c.form, package_slug: c.packageSlug });
  }, []);
  return null;
}
