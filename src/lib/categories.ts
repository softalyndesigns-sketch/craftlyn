import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  Grid3x3,
  Shield,
  Cloud,
  Gem,
  HardHat,
  KeyRound,
  Tag,
} from "lucide-react";
import { CATEGORY_ETSY_IMAGES } from "./etsy-catalog";

export interface ManufactureCategory {
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export const MANUFACTURE_CATEGORIES: ManufactureCategory[] = [
  {
    name: "Embroidered Patches",
    slug: "embroidered-patches",
    description: "Vibrant thread embroidery with iron-on or velcro backing",
    icon: Sparkles,
    image: CATEGORY_ETSY_IMAGES["embroidered-patches"],
  },
  {
    name: "Woven Patches",
    slug: "woven-patches",
    description: "Fine-detail woven labels for intricate logos & small text",
    icon: Grid3x3,
    image: CATEGORY_ETSY_IMAGES["woven-patches"],
  },
  {
    name: "PVC Patches",
    slug: "pvc-patches",
    description: "Tactical embroidered badges with hook & loop backing",
    icon: Shield,
    image: CATEGORY_ETSY_IMAGES["pvc-patches"],
  },
  {
    name: "Chenille Patches",
    slug: "chenille-patches",
    description: "Classic varsity chenille with fuzzy premium texture",
    icon: Cloud,
    image: CATEGORY_ETSY_IMAGES["chenille-patches"],
  },
  {
    name: "Leather Patches",
    slug: "leather-patches",
    description: "Custom name patches with premium script embroidery",
    icon: Gem,
    image: CATEGORY_ETSY_IMAGES["leather-patches"],
  },
  {
    name: "Hat Patches",
    slug: "hat-patches",
    description: "Sports & team patches for jerseys, hats, and uniforms",
    icon: HardHat,
    image: CATEGORY_ETSY_IMAGES["hat-patches"],
  },
  {
    name: "PVC Keychains",
    slug: "pvc-keychains",
    description: "Custom embroidered key tags for promos and events",
    icon: KeyRound,
    image: CATEGORY_ETSY_IMAGES["pvc-keychains"],
  },
  {
    name: "Embroidered Keychains",
    slug: "embroidered-keychains",
    description: "Stitched fabric keychains with metal ring attachment",
    icon: Tag,
    image: CATEGORY_ETSY_IMAGES["embroidered-keychains"],
  },
];
