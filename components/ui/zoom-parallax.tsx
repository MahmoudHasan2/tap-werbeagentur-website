"use client";

// Zoom Parallax - a scroll-driven photo collage. Up to 7 photos sit in a
// loose collage around a centre photo; as you scroll through the section it
// stays pinned while every photo scales up at its own rate, so the collage
// flies apart past the edges and the centre photo grows to fill the screen.
//
// Source: 21st.dev "zoom-parallax". GreficLib changes: per-photo positions
// moved from long arbitrary Tailwind classes (`[&>div]:!-top-[30vh]...`) to a
// plain layout table; the demo's undeclared Lenis dependency removed; default
// Unsplash photos; scroll length is a prop; reduced motion keeps the collage still.

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ZoomParallaxImage {
  src: string;
  alt?: string;
}

export interface ZoomParallaxProps {
  /** Up to 7 images; the first is the centre one that ends up filling the screen. */
  images?: ZoomParallaxImage[];
  /** Total scroll length of the section, in viewport heights. @default 300 */
  scrollLength?: number;
  className?: string;
}

const IMG = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format&fit=crop`;

export const zoomParallaxDefaultImages: ZoomParallaxImage[] = [
  { src: IMG("1487958449943-2429e8be8625"), alt: "Modern white architecture" },
  { src: IMG("1477959858617-67f85cf4f1df"), alt: "City skyline" },
  { src: IMG("1488972685288-c3fd157d7c7a"), alt: "Geometric building lines" },
  { src: IMG("1506905925346-21bda4d32df4"), alt: "Mountains above the clouds" },
  { src: IMG("1569383746724-6f1b882b8f46"), alt: "Blue houses on a hillside" },
  { src: IMG("1507525428034-b723cf961d3e"), alt: "Ocean waves on a beach" },
  { src: IMG("1441974231531-c6227db76b6e"), alt: "Sunlit forest path" },
];

/** Where each photo sits, offset from the centre, and how big it is (vw / vh). */
const LAYOUT: { top: string; left: string; width: string; height: string }[] = [
  { top: "0", left: "0", width: "25vw", height: "25vh" }, // centre
  { top: "-30vh", left: "5vw", width: "35vw", height: "30vh" },
  { top: "-10vh", left: "-25vw", width: "20vw", height: "45vh" },
  { top: "0", left: "27.5vw", width: "25vw", height: "25vh" },
  { top: "27.5vh", left: "5vw", width: "20vw", height: "25vh" },
  { top: "27.5vh", left: "-22.5vw", width: "30vw", height: "25vh" },
  { top: "22.5vh", left: "25vw", width: "15vw", height: "15vh" },
];

/** Final scale of each photo at the end of the scroll. */
const END_SCALE = [4, 5, 6, 5, 6, 8, 9];

export function ZoomParallax({
  images = zoomParallaxDefaultImages,
  scrollLength = 300,
  className,
}: ZoomParallaxProps) {
  const container = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  // Hooks cannot run in a loop over a variable list, so make all seven up front.
  const s0 = useTransform(scrollYProgress, [0, 1], [1, END_SCALE[0]]);
  const s1 = useTransform(scrollYProgress, [0, 1], [1, END_SCALE[1]]);
  const s2 = useTransform(scrollYProgress, [0, 1], [1, END_SCALE[2]]);
  const s3 = useTransform(scrollYProgress, [0, 1], [1, END_SCALE[3]]);
  const s4 = useTransform(scrollYProgress, [0, 1], [1, END_SCALE[4]]);
  const s5 = useTransform(scrollYProgress, [0, 1], [1, END_SCALE[5]]);
  const s6 = useTransform(scrollYProgress, [0, 1], [1, END_SCALE[6]]);
  const scales = [s0, s1, s2, s3, s4, s5, s6];

  return (
    <div ref={container} className={cn("relative", className)} style={{ height: `${scrollLength}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {images.slice(0, LAYOUT.length).map(({ src, alt }, index) => {
          const box = LAYOUT[index];
          return (
            <motion.div
              key={src + index}
              style={{ scale: reduce ? 1 : scales[index] }}
              className="absolute top-0 flex h-full w-full items-center justify-center"
            >
              <div className="relative" style={box}>
                <img
                  src={src}
                  alt={alt || `Parallax image ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default ZoomParallax;
