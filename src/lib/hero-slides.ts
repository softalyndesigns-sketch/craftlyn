/** Homepage hero banner slides — local product photography. */

export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  href: string;
  secondaryHref: string;
  eyebrow: string;
  tag: string;
  primaryCta: string;
  secondaryCta: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/banner/keychains-collection.png",
    eyebrow: "Premium Custom Manufacturing",
    tag: "Patches & Keychains",
    title: "Custom Patches & Keychains For Brands",
    subtitle:
      "Premium embroidered, woven, PVC, chenille & leather patches plus custom keychains — free digital proof on every order.",
    href: "/products",
    secondaryHref: "/quote",
    primaryCta: "Shop Collection",
    secondaryCta: "Get Free Quote",
  },
  {
    image: "/images/banner/personalized-keychains.png",
    eyebrow: "Personalized For Every Occasion",
    tag: "Custom Keychains",
    title: "Personalized Custom Keychains",
    subtitle:
      "Embroidered and acrylic keychains with your logo, name, or design. Perfect for promos, events, and bulk business gifting.",
    href: "/products?category=embroidered-keychains",
    secondaryHref: "/quote",
    primaryCta: "Browse Keychains",
    secondaryCta: "Request Quote",
  },
  {
    image: "/images/banner/custom-key-tags.png",
    eyebrow: "Bulk Orders Welcome",
    tag: "Promotional Products",
    title: "Custom Key Tags & Promotional Products",
    subtitle:
      "Stand out with fully customized key tags and branded merchandise. MOQ from 10 pieces with worldwide shipping.",
    href: "/quote",
    secondaryHref: "/products",
    primaryCta: "Start Your Order",
    secondaryCta: "View Products",
  },
];

export const HERO_AUTOPLAY_MS = 7000;
