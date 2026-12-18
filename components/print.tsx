"use client";

// Press-sheet vocabulary: registration plates, reveals, crop marks, colour bar,
// registration target. Shared by every page.

import * as React from "react";
import { cn } from "@/lib/utils";

export function useInView<T extends Element>(options: { once?: boolean; margin?: string } = {}) {
  const { once = true, margin = "0px 0px -12% 0px" } = options;
  const ref = React.useRef<T>(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, margin]);
  return [ref, inView] as const;
}

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

/** Heading printed as offset C / M / Y plates that converge into register. */
export function Register({
  as = "h2",
  children,
  className,
  hover = false,
}: {
  as?: Tag;
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const Comp = as as React.ElementType;
  // Plain-text headings: the colour plates are CSS pseudo-elements (data-text), so the
  // heading text exists once in the document (no 4x repeat for translators, readers, SEO).
  if (typeof children === "string") {
    return (
      <Comp ref={ref} data-in={inView} data-text={children} className={cn("reg", hover && "reg-hover", className)}>
        <span className="reg-ink block">{children}</span>
      </Comp>
    );
  }
  return (
    <Comp ref={ref} data-in={inView} className={cn("reg", hover && "reg-hover", className)}>
      <span aria-hidden="true" className="reg-plate reg-y">{children}</span>
      <span aria-hidden="true" className="reg-plate reg-c">{children}</span>
      <span aria-hidden="true" className="reg-plate reg-m">{children}</span>
      <span className="reg-ink block">{children}</span>
    </Comp>
  );
}

export function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  image = false,
}: {
  as?: Tag | "section" | "figure" | "li" | "ul";
  children: React.ReactNode;
  className?: string;
  delay?: number;
  image?: boolean;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const Comp = as as React.ElementType;
  return (
    <Comp
      ref={ref}
      data-in={inView}
      className={cn(image ? "reveal-img" : "reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Comp>
  );
}

/** Four crop marks outside the corners of the parent (parent gets `.crop`). */
export function CropMarks() {
  return (
    <>
      <span aria-hidden="true" className="cm cm-tl" />
      <span aria-hidden="true" className="cm cm-tr" />
      <span aria-hidden="true" className="cm cm-bl" />
      <span aria-hidden="true" className="cm cm-br" />
    </>
  );
}

const BAR = [
  "var(--cyan)",
  "var(--magenta)",
  "var(--yellow)",
  "var(--ink)",
  "color-mix(in srgb, var(--magenta) 75%, white)",
  "color-mix(in srgb, var(--magenta) 50%, white)",
  "color-mix(in srgb, var(--magenta) 25%, white)",
  "color-mix(in srgb, var(--ink) 60%, white)",
  "color-mix(in srgb, var(--ink) 30%, white)",
  "color-mix(in srgb, var(--cyan) 50%, var(--yellow))",
  "color-mix(in srgb, var(--magenta) 50%, var(--yellow))",
  "color-mix(in srgb, var(--cyan) 50%, var(--magenta))",
];

/** Colour-control strip printed along the edge of a sheet. */
export function ColorBar({ className, cells = 12 }: { className?: string; cells?: number }) {
  return (
    <div aria-hidden="true" className={cn("flex h-2.5", className)}>
      {Array.from({ length: cells }, (_, i) => (
        <span key={i} className="h-full flex-1" style={{ background: BAR[i % BAR.length] }} />
      ))}
    </div>
  );
}

/** Registration target: circle and cross-hair. */
export function RegMark({ className, size = 22 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
      <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Small-caps slug along the sheet edge: job, page, plates. */
export function Slug({ page, className }: { page: string; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("label flex items-center gap-3 text-ink-soft", className)}>
      <RegMark size={14} className="text-ink" />
      <span>TAP Werbeagentur</span>
      <span className="h-px w-8 bg-rule" />
      <span>{page}</span>
      <span className="flex gap-1">
        <i className="block size-2 bg-cyan" />
        <i className="block size-2 bg-magenta" />
        <i className="block size-2 bg-yellow" />
        <i className="block size-2 bg-ink" />
      </span>
    </div>
  );
}

/** Count up from 0 once visible (keeps any suffix like "+"). */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const target = parseInt(value, 10);
  const suffix = value.replace(/^\d+/, "");
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [n, setN] = React.useState(target);
  const started = React.useRef(false);
  React.useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);
  return (
    <span ref={ref} className={cn("tabular", className)}>
      {n}
      {suffix}
    </span>
  );
}
