import { cacheLife } from "next/cache";

/** Current year for the footer. Cached and refreshed daily, so it never goes stale. */
export async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
