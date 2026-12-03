import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "./site";

/** Certificate links show only once the PDF is dropped into /public. Server components only. */
export const hasCertificate = existsSync(join(process.cwd(), "public", site.certificate));
