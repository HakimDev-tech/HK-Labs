export const SITE_URL = "https://hk-labs.vercel.app";
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
export const SITE_NAME = "HK Labs";
export const SITE_DEFAULT_TITLE = "HK Labs — Independent Digital Studio";
export const SITE_TITLE_TEMPLATE = "%s — HK Labs";
export const SITE_DESCRIPTION =
  "HK Labs is an independent digital studio crafting high-contrast websites, interactive WebGL experiences, and modern web applications for growing businesses across the US and UK.";
export const SITE_OG_DESCRIPTION =
  "Bespoke digital products, kinetic interaction, and precision engineering for ambitious businesses.";

export function buildCanonicalUrl(path = ""): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
