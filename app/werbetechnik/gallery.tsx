"use client";

import { ScrollGallery } from "@/components/ui/scroll-gallery";
import { IMG, z } from "@/lib/content";

export function WerbetechnikGallery() {
  return (
    <ScrollGallery
      variant="studio"
      prefixLabel="Werbetechnik"
      linkLabel="Anfragen"
      scrollPerTransition={120}
      timing={{ initialDelay: 20, finalDelay: 30 }}
      slides={[
        { title: "3D Druck", image: z(IMG.druck3d, 1920, 1280), url: "/kontakt" },
        { title: "Leuchtbuchstaben", image: z(IMG.leuchtbuchstaben, 1920, 1280), url: "/kontakt" },
        { title: "Firmenschilder", image: z(IMG.lightboxes, 1920, 1280), url: "/kontakt" },
        { title: "Made in Germany", image: z(IMG.lichtHandwerk, 1920, 1280), url: "/kontakt" },
      ]}
      classNames={{
        info: "border-0 bg-ink/85 py-5",
        prefixText: "label !text-[0.75rem] !tracking-[0.16em] text-white/70",
        titleText: "display-wide !text-[clamp(1.4rem,3vw,2.6rem)] !leading-none",
        title: "!h-[clamp(1.6rem,3.2vw,2.8rem)]",
        linkText: "label !text-[0.8rem] text-white underline decoration-magenta decoration-2 underline-offset-8",
      }}
    />
  );
}
