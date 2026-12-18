import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { CmsReady } from "@/components/cms-ready";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsappButton } from "@/components/whatsapp-button";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TAP Werbeagentur – Werbetechnik / Digitaldruck",
    template: "%s – TAP Werbeagentur",
  },
  description:
    "Wir sind die Experten für kreative Lichtlösungen, die Marken zum Strahlen bringen und Emotionen wecken. Leuchtbuchstaben, Werbetechnik, Digitaldruck, Textildruck und Corporate Design aus Barsinghausen.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#10110d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script src="/cms.php" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-paper">
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-magenta focus:px-4 focus:py-2 focus:text-white">
          Zum Inhalt springen
        </a>
        <CmsReady />
        <SiteHeader />
        <main id="inhalt">{children}</main>
        <SiteFooter />
        <WhatsappButton />
      </body>
    </html>
  );
}
