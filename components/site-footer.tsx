import Link from "next/link";
import { NavLink } from "@/components/nav-link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, NAV } from "@/lib/content";
import { InstagramIcon, TiktokIcon } from "@/components/brand-icons";
import { ColorBar, RegMark } from "@/components/print";

// Real accounts only; WhatsApp is the floating button.
const SOCIAL = [
  { href: CONTACT.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: CONTACT.tiktok, label: "TikTok", Icon: TiktokIcon },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-magenta text-white">
      <ColorBar className="h-1.5" cells={24} />
      <div className="mx-auto max-w-[1440px] px-4 pb-6 pt-12 sm:px-6 lg:px-10 lg:pt-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="TAP Werbeagentur – Startseite" className="inline-block">
              <img src="/logo-footer.png" alt="TAP Werbeagentur" className="h-auto w-full max-w-[21rem]" width={768} height={128} />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed">
              Ihre Werbeagentur aus Barsinghausen für Corporate Design, Werbetechnik, Digitaldruck und Textildruck –
              von der Idee bis zur Montage.
            </p>
            <ul className="mt-6 flex gap-2">
              {SOCIAL.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-11 items-center gap-2 bg-ink px-4 font-semibold text-white transition-colors hover:bg-white hover:text-ink"
                  >
                    <Icon size={18} /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Seiten">
            <p className="label mb-4 text-white">Seiten</p>
            <ul className="space-y-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="group inline-flex items-center gap-2 font-semibold hover:underline hover:decoration-2 hover:underline-offset-4">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label mb-4 text-white">Kontakt</p>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-3 font-semibold hover:underline hover:underline-offset-4">
                  <Mail className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="flex items-start gap-3 font-semibold hover:underline hover:underline-offset-4">
                  <Phone className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 font-semibold">
                <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <span>
                  {CONTACT.street}
                  <br />
                  {CONTACT.city}
                </span>
              </li>
              <li className="flex items-start gap-3 font-semibold">
                <Clock className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <span>Mo – Fr: 09:00–18:00 Uhr</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/30 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/impressum" className="hover:underline hover:underline-offset-4">Impressum</Link>
            <Link href="/datenschutzerklarung" className="hover:underline hover:underline-offset-4">Datenschutz</Link>
            <RegMark size={18} className="text-white/80" />
          </div>
        </div>
      </div>
    </footer>
  );
}
