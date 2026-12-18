"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedBackground from "@/components/ui/animated-tabs";
import { cn } from "@/lib/utils";
import { GraffitiIcon, type GraffitiIconName } from "@/components/decorative/graffiti-icon";

/**
 * `anchor`: where the pill jumps to when it isn't the section itself (Smash
 * jumps to the Sugar Daddy card, which sits right above the Smash section).
 */
type NavCategory = { id: string; label: string; icon?: GraffitiIconName; anchor?: string };

/**
 * Sticky category bar for /carta. The yellow pill slides to whichever section
 * is in view (scroll-spy) and to whatever the user taps. Sits just under the
 * site nav (62px mobile / 70px md).
 */
export function CartaCategoryNav({
  categories,
  className,
}: {
  categories: NavCategory[];
  className?: string;
}) {
  const [active, setActive] = useState(categories[0]?.id);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // the anchor counts as part of its category for the scroll-spy
    const owner = new Map<string, string>();
    categories.forEach((c) => {
      owner.set(c.id, c.id);
      if (c.anchor) owner.set(c.anchor, c.id);
    });
    const sections = [...owner.keys()]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        const id = visible && owner.get(visible.target.id);
        if (id) setActive(id);
      },
      // a thin band a third of the way down the viewport
      { rootMargin: "-30% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [categories]);

  // reloading the carta always starts at the top (Entrantes) instead of the
  // browser putting you back wherever you were; a #hash still wins
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type !== "reload" || window.location.hash) return;
    const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
    toTop();
    // the browser may restore the old position after hydration
    window.addEventListener("load", toTop, { once: true });
    return () => window.removeEventListener("load", toTop);
  }, []);

  // keep the active pill in view on narrow screens without touching page scroll
  useEffect(() => {
    const bar = scroller.current;
    const pill = bar?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!bar || !pill) return;
    bar.scrollTo({
      left: pill.offsetLeft - bar.clientWidth / 2 + pill.clientWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <div
      className={cn(
        "sticky top-[62px] z-40 -mx-4 border-b border-mr-cream/10 bg-mr-black/90 px-4 py-3 backdrop-blur-md md:top-[70px] md:-mx-8 md:px-8",
        className
      )}
    >
      <div
        ref={scroller}
        className="relative flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <AnimatedBackground
          defaultValue={active}
          onValueChange={(id) => id && setActive(id)}
          className="rounded-full border-2 border-mr-black bg-mr-yellow shadow-[0_3px_0_0_rgba(0,0,0,1)]"
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        >
          {categories.map((category) => (
            <a
              key={category.id}
              data-id={category.id}
              href={`#${category.anchor ?? category.id}`}
              onClick={(e) => {
                // scroll without leaving a #hash in the URL, so reloading or
                // coming back to the carta doesn't land mid-page
                const target = document.getElementById(category.anchor ?? category.id);
                if (!target || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2 font-tag text-xs tracking-wide text-mr-cream/70 transition-colors duration-200 hover:text-mr-cream data-[checked=true]:text-mr-black"
            >
              {category.icon && (
                <GraffitiIcon name={category.icon} className="-my-1 mr-1.5 size-6" />
              )}
              {category.label}
            </a>
          ))}
        </AnimatedBackground>
      </div>
    </div>
  );
}
