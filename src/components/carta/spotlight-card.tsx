import { Fragment } from "react";
import Image from "next/image";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";
import type { Spotlight } from "@/lib/full-menu-data";

type SpotlightDish = Spotlight & {
  name: string;
  price: string;
  description: string;
  image: string;
};

/**
 * Tarjeta grande de plato destacado (foto a un lado, textos al otro): la usa
 * el plato insignia (amarillo) y las novedades de la carta (rojo).
 */
export async function SpotlightCard({
  id,
  dish,
  accent = "yellow",
  preload = false,
  heading: Heading = "h2",
  wideImage = false,
  className,
}: {
  id: string;
  dish: SpotlightDish;
  accent?: "yellow" | "red";
  preload?: boolean;
  /** h3 cuando va dentro de una categoría (que ya tiene su h2). */
  heading?: "h2" | "h3";
  /** Plato apaisado (raciones): en móvil la foto va en 5:4 para no dejar tanto negro. */
  wideImage?: boolean;
  className?: string;
}) {
  const { t } = await getI18n();
  const red = accent === "red";

  return (
    <article
      id={id}
      className={cn(
        "grid scroll-mt-36 overflow-hidden rounded-3xl border-2 bg-black md:grid-cols-2",
        red ? "border-mr-red shadow-[0_0_0_4px_rgba(232,64,44,0.15)]" : "border-mr-yellow",
        className
      )}
    >
      <div
        className={cn(
          "relative order-first w-full sm:mx-auto sm:max-w-md md:order-last md:max-w-none md:aspect-auto md:min-h-[560px]",
          wideImage ? "aspect-[5/4] sm:aspect-[4/5]" : "aspect-[4/5]"
        )}
      >
        <Image
          src={dish.image}
          alt={t.menu.dishAlt(dish.name)}
          fill
          preload={preload}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover md:object-contain"
        />
        {/* fade into the copy column so the black backdrop reads as one surface */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent md:inset-y-0 md:left-0 md:right-auto md:h-auto md:w-24 md:bg-gradient-to-r" />
        <span className="absolute right-4 top-4 rotate-6 rounded-full border-2 border-mr-black bg-mr-yellow px-5 py-2.5 font-tag text-xl text-mr-black shadow-[0_4px_0_0_rgba(0,0,0,1)]">
          {dish.price}
        </span>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          {dish.badges.map((badge, i) => (
            <span
              key={badge}
              className={cn(
                i === 0
                  ? "-rotate-2 rounded-xl px-3 py-1 font-tag text-[11px] tracking-wide shadow-[0_3px_0_0_rgba(0,0,0,1)]"
                  : "rounded-full border px-3 py-1 font-tag text-[11px] tracking-widest",
                i === 0 && (red ? "bg-mr-red text-mr-cream" : "bg-mr-yellow text-mr-black"),
                i !== 0 && (red ? "border-mr-red/50 text-mr-red" : "border-mr-yellow/40 text-mr-yellow")
              )}
            >
              {badge}
            </span>
          ))}
        </div>

        <p className={cn("mt-6 font-tag text-xs tracking-widest", red ? "text-mr-red" : "text-mr-yellow/70")}>
          {dish.eyebrow}
        </p>
        <Heading className="mt-1 font-display text-6xl leading-[0.82] text-mr-cream sm:text-7xl lg:text-8xl">
          {/* cada palabra entera en su línea: "ONLY-FANS" no se parte por el guion */}
          {dish.name.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="whitespace-nowrap">{word}</span>
            </Fragment>
          ))}
        </Heading>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-mr-cream/65 sm:text-base">
          {dish.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {dish.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-mr-cream/15 px-3 py-1 font-tag text-[11px] tracking-wide text-mr-cream/70"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="mt-6 border-t border-mr-cream/10 pt-4">
          <span className="font-tag text-[11px] tracking-widest text-mr-yellow/80">
            ✓ {dish.footer}
          </span>
        </div>
      </div>
    </article>
  );
}
