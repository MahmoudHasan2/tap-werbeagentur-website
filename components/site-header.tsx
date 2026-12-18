"use client";

import * as React from "react";
import Link from "next/link";
import { NavLink } from "@/components/nav-link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LOGO, NAV } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ColorBar } from "@/components/print";

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

export function SiteHeader() {
  const pathname = norm(usePathname() || "/");
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => setOpen(false), [pathname]);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  React.useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-ink text-white">
      <div
        className={cn(
          "mx-auto flex max-w-[1440px] items-center gap-6 px-4 transition-[height] duration-500 sm:px-6 lg:px-10",
          scrolled ? "h-16" : "h-20",
        )}
      >
        {/* Logo in its light version, readable straight on the dark header */}
        <Link href="/" aria-label="TAP Werbeagentur – Startseite" className="relative flex shrink-0 items-center">
          <img src={LOGO} alt="TAP Werbeagentur" className="logo-on-dark h-8 w-auto sm:h-9" width={216} height={36} />
        </Link>

        <nav aria-label="Hauptnavigation" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative block whitespace-nowrap px-2 py-2 text-[0.82rem] 2xl:px-3 font-semibold tracking-wide transition-colors [font-stretch:110%]",
                      active ? "text-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2 -bottom-0.5 2xl:inset-x-3 h-[3px] origin-left bg-magenta transition-transform duration-500 [transition-timing-function:var(--ease-out)]",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link href="/kontakt" className="btn btn-primary ml-auto hidden min-h-11 py-2.5 sm:inline-flex xl:ml-2">
          Anfragen
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          className="ml-auto grid size-11 place-items-center text-white sm:ml-0 xl:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      <ColorBar className="h-1" cells={24} />

      {/* Mobile sheet: only in the page while open, so the menu is not loaded twice */}
      {open && (
      <div
        id="mobile-nav"
        className="absolute inset-x-0 top-full h-[calc(100dvh-68px)] overflow-y-auto bg-ink px-6 pb-10 pt-6 xl:hidden"
      >
        <ul className="flex flex-col">
          {NAV.map((item, i) => {
            const active = pathname === item.href;
            return (
              <li key={item.href} className="border-b border-white/10" style={{ animation: `navIn .6s var(--ease-out) ${i * 50}ms both` }}>
                <NavLink
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-4 text-2xl font-bold [font-stretch:120%]",
                    active ? "text-magenta" : "text-white",
                  )}
                >
                  {item.label}
                  <ArrowUpRight className="size-5 opacity-50" aria-hidden="true" />
                </NavLink>
              </li>
            );
          })}
        </ul>
        <Link href="/kontakt" className="btn btn-primary mt-8 w-full">
          Anfragen
        </Link>
        <style>{`@keyframes navIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none}}`}</style>
      </div>
      )}
    </header>
  );
}
