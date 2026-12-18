"use client";

// Every page change runs one print pass: a magenta sheet with registration
// marks sweeps across and lifts off the new page. Skipped on first load and
// under reduced motion.

import * as React from "react";
import { RegMark } from "@/components/print";

let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const [pass, setPass] = React.useState(false);

  React.useLayoutEffect(() => {
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPass(true);
    const t = window.setTimeout(() => setPass(false), 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      {pass && (
        <div aria-hidden="true" className="print-pass pointer-events-none fixed inset-0 z-[60]">
          <div className="print-pass-sheet absolute inset-0 bg-magenta">
            <RegMark size={34} className="absolute left-6 top-28 text-white/80" />
            <RegMark size={34} className="absolute bottom-8 right-6 text-white/80" />
            <span className="print-pass-head absolute inset-y-0 right-0 w-3 bg-ink" />
          </div>
          <style>{`
            .print-pass-sheet{animation:passOff .85s cubic-bezier(.7,0,.2,1) forwards}
            @keyframes passOff{0%{clip-path:inset(0 0 0 0)}35%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 0 0 100%)}}
          `}</style>
        </div>
      )}
      {children}
    </>
  );
}
