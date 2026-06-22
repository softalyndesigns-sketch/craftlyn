/** Verified CraftlynStudio Etsy listing images — from shop RSS feed only. */

const base = "https://i.etsystatic.com/63989672/r/il";

export const ETSY = {
  wovenPatches:
    `${base}/3a8962/8153133708/il_794xN.8153133708_q25f.jpg`,
  embroideredKeychains:
    `${base}/6bca92/8156455338/il_794xN.8156455338_faqr.jpg`,
  chenillePatches:
    `${base}/25f5d2/8165150155/il_794xN.8165150155_djk0.jpg`,
  soccerRetroPatch:
    `${base}/fefef7/8113507130/il_794xN.8113507130_oeri.jpg`,
  soccerJerseyPatch:
    `${base}/7e10b4/8140661360/il_794xN.8140661360_onsb.jpg`,
  embroideredNamePatch:
    `${base}/0cbf56/8094451046/il_794xN.8094451046_5eyc.jpg`,
  moralePatches:
    `${base}/6b280b/8142167091/il_794xN.8142167091_j46y.jpg`,
  embroideredLogoPatches:
    `${base}/625070/8204342911/il_794xN.8204342911_15x3.jpg`,
  memorialKeychain:
    `${base}/dcde0a/7898811739/il_794xN.7898811739_pl7n.jpg`,
  coupleKeychain:
    `${base}/eae3d0/7895547925/il_794xN.7895547925_fsmk.jpg`,
} as const;

/** Category card images — each matches the category name from our shop. */
export const CATEGORY_ETSY_IMAGES: Record<string, string> = {
  "embroidered-patches": ETSY.embroideredLogoPatches,
  "woven-patches": ETSY.wovenPatches,
  "pvc-patches": ETSY.moralePatches,
  "chenille-patches": ETSY.chenillePatches,
  "leather-patches": ETSY.embroideredNamePatch,
  "hat-patches": ETSY.soccerRetroPatch,
  "pvc-keychains": ETSY.embroideredKeychains,
  "embroidered-keychains": ETSY.embroideredKeychains,
};

export function getCategoryImage(slug: string): string | undefined {
  return CATEGORY_ETSY_IMAGES[slug];
}
