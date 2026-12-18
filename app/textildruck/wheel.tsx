"use client";

import { FerrisWheelGallery } from "@/components/ui/ferris-wheel-gallery";
import { IMG, z } from "@/lib/content";

const PRODUCTS = [
  { id: "polo", title: "Poloshirt", src: z(IMG.polo, 900, 900), alt: "Navy Poloshirt mit farbigem Logo-Druck" },
  { id: "tshirt", title: "T-shirt", src: z(IMG.tshirt, 900, 900), alt: "Navy T-Shirt mit farbigem Logo-Druck" },
  { id: "pullover", title: "Pullover", src: z(IMG.pullover, 900, 900), alt: "Navy Pullover mit farbigem Logo-Druck" },
  { id: "zipper", title: "Zipper", src: z(IMG.zipper, 900, 900), alt: "Dunkler Zipper-Hoodie mit farbigem Logo-Druck" },
  { id: "kaepi", title: "Käpi", src: z(IMG.cap, 900, 900), alt: "Dunkle Kappe mit farbigem Logo-Druck" },
  { id: "schurze", title: "Schurze", src: z(IMG.apron, 900, 900), alt: "Schwarze Schürze mit farbigem Logo-Druck" },
];

export function ProductWheel() {
  return <FerrisWheelGallery items={PRODUCTS} autoplay interval={3800} />;
}
