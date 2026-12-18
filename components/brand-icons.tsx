import { siInstagram, siTiktok, siWhatsapp } from "simple-icons";

type IconProps = { className?: string; size?: number };

function make(path: string) {
  return function BrandIcon({ className, size = 20 }: IconProps) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
        <path d={path} />
      </svg>
    );
  };
}

export const InstagramIcon = make(siInstagram.path);
export const TiktokIcon = make(siTiktok.path);
export const WhatsappIcon = make(siWhatsapp.path);
