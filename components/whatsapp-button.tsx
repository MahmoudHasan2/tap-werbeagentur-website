import { CONTACT } from "@/lib/content";
import { WhatsappIcon } from "@/components/brand-icons";

export function WhatsappButton() {
  return (
    <a
      href={CONTACT.whatsapp}
      aria-label="WhatsApp: Nachricht an TAP Werbeagentur"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-0 bg-ink text-white shadow-[0_10px_30px_-8px_rgba(16,17,13,0.55)] transition-all duration-500 [--notch:10px] notch hover:bg-magenta sm:bottom-7 sm:right-7"
    >
      <span className="grid size-14 place-items-center">
        <WhatsappIcon size={24} />
      </span>
      <span className="label max-w-0 overflow-hidden whitespace-nowrap pr-0 transition-all duration-500 group-hover:max-w-40 group-hover:pr-5">
        WhatsApp
      </span>
    </a>
  );
}
