const ETSY_SHOP_RSS = "https://www.etsy.com/shop/CraftlynStudio/rss";

export interface EtsyListing {
  listingId: string;
  title: string;
  slug: string;
  link: string;
  price: number;
  image: string;
  description: string;
  shortDescription: string;
  categorySlug: string;
  moq: number;
}

export function upgradeEtsyImageUrl(url: string): string {
  return url.replace(/il_\d+xN/, "il_794xN");
}

export function cleanTitle(title: string): string {
  return title.replace(/\s+by CraftlynStudio\s*$/i, "").trim();
}

export function extractListingId(link: string): string {
  const match = link.match(/\/listing\/(\d+)/);
  return match?.[1] ?? "";
}

export function extractSlug(link: string): string {
  const match = link.match(/\/listing\/\d+\/([^/?]+)/);
  if (match?.[1]) return match[1];
  const id = extractListingId(link);
  return `etsy-${id}`;
}

export function parsePrice(descriptionHtml: string): number {
  const match = descriptionHtml.match(/class=&quot;price&quot;&gt;([\d.]+)\s*USD/i);
  return match ? parseFloat(match[1]) : 0;
}

export function parseImage(descriptionHtml: string): string {
  const match = descriptionHtml.match(/src=&quot;(https:\/\/i\.etsystatic\.com[^&]+)&quot;/i);
  return match ? upgradeEtsyImageUrl(match[1]) : "";
}

export function htmlToText(html: string): string {
  return html
    .replace(/&lt;br\s*\/?&gt;/gi, "\n")
    .replace(/&lt;[^&]+&gt;/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function extractDescriptionText(descriptionHtml: string): string {
  const descMatch = descriptionHtml.match(
    /class=&quot;description&quot;&gt;([\s\S]*?)<\/p>/i
  );
  if (!descMatch) return htmlToText(descriptionHtml);
  return htmlToText(descMatch[1]);
}

export function detectCategory(title: string, description: string): string {
  const text = `${title} ${description}`.toLowerCase();
  if (text.includes("woven")) return "woven-patches";
  if (text.includes("chenille")) return "chenille-patches";
  if (text.includes("pvc") && text.includes("keychain")) return "pvc-keychains";
  if (text.includes("pvc") || text.includes("rubber")) return "pvc-patches";
  if (text.includes("leather")) return "leather-patches";
  if (text.includes("hat") || text.includes("cap")) return "hat-patches";
  if (text.includes("keychain") || text.includes("key tag") || text.includes("key ring"))
    return "embroidered-keychains";
  if (text.includes("embroidered") || text.includes("embroidery")) return "embroidered-patches";
  return "embroidered-patches";
}

export function detectMoq(description: string): number {
  const match = description.match(/minimum order[:\s]*(\d+)/i);
  if (match) return parseInt(match[1], 10);
  const moqMatch = description.match(/moq[:\s]*(\d+)/i);
  if (moqMatch) return parseInt(moqMatch[1], 10);
  return 10;
}

export function firstSentence(text: string): string {
  const sentence = text.split(/[.!?]\s/)[0]?.trim();
  if (!sentence) return text.slice(0, 160);
  return sentence.length > 160 ? `${sentence.slice(0, 157)}...` : sentence;
}

export function parseRssXml(xml: string): EtsyListing[] {
  const items = xml.split("<item>").slice(1);
  const listings: EtsyListing[] = [];

  for (const chunk of items) {
    const titleMatch = chunk.match(/<title>([\s\S]*?)<\/title>/);
    const linkMatch = chunk.match(/<link>(https:\/\/www\.etsy\.com\/listing\/[^<\s]+)/);
    const descMatch = chunk.match(/<description>([\s\S]*?)<\/description>/);

    if (!titleMatch || !linkMatch || !descMatch) continue;

    const link = linkMatch[1].trim();
    const rawDesc = descMatch[1];
    const description = extractDescriptionText(rawDesc);
    const title = cleanTitle(titleMatch[1].trim());
    const price = parsePrice(rawDesc);
    const image = parseImage(rawDesc);

    listings.push({
      listingId: extractListingId(link),
      title,
      slug: extractSlug(link),
      link,
      price,
      image,
      description,
      shortDescription: firstSentence(description),
      categorySlug: detectCategory(title, description),
      moq: detectMoq(description),
    });
  }

  return listings;
}

export async function fetchEtsyListings(
  rssUrl = ETSY_SHOP_RSS
): Promise<EtsyListing[]> {
  const res = await fetch(rssUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "application/rss+xml, application/xml, text/xml, */*",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch Etsy RSS: ${res.status}`);
  }

  const xml = await res.text();
  return parseRssXml(xml);
}

export function buildVariants(unitPrice: number, moq: number) {
  const qtys = [
    moq,
    moq * 2,
    moq * 5,
    moq * 10,
  ].filter((q, i, arr) => arr.indexOf(q) === i);

  return qtys.map((qty) => ({
    name: `${qty} pieces`,
    price: Math.round(unitPrice * qty * 100) / 100,
  }));
}
