import { cn } from "@/lib/utils";
import { CropMarks, Register, Reveal } from "@/components/print";
import { Container } from "@/components/sections";

/** Image + text spread. `flip` puts the image on the right. */
export function Feature({
  title,
  img,
  alt,
  children,
  flip = false,
  action,
  tone = "paper",
}: {
  title: string;
  img: string;
  alt: string;
  children: React.ReactNode;
  flip?: boolean;
  action?: React.ReactNode;
  tone?: "paper" | "tint";
}) {
  return (
    <section className={cn("py-16 lg:py-24", tone === "tint" && "border-t border-rule")}>
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal image className={cn("crop mx-7 sm:mx-9 lg:mx-0", flip && "lg:order-2")}>
          <CropMarks />
          <img
            src={img}
            alt={alt}
            className={cn("aspect-[4/3] w-full object-cover [--notch:40px]", flip ? "notch-bl" : "notch")}
            loading="lazy"
          />
        </Reveal>
        <div className={cn(flip && "lg:order-1")}>
          <Register as="h2" className="display text-[clamp(2.1rem,4.6vw,3.9rem)]">
            {title}
          </Register>
          <Reveal className="prose-tap mt-7 text-lg text-ink-soft">{children}</Reveal>
          {action && <div className="mt-9">{action}</div>}
        </div>
      </Container>
    </section>
  );
}
