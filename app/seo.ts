const configuredUrl = process.env.SITE_URL?.trim() || "https://www.cahayawaskithajogja.com";
const siteOrigin = new URL(configuredUrl).origin;

if (!/^https?:\/\//.test(siteOrigin)) {
  throw new Error("SITE_URL harus berupa URL HTTP atau HTTPS.");
}

export function absoluteSiteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}

export function canonicalAlternates(path: string) {
  return { canonical: absoluteSiteUrl(path) };
}
