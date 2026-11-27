import { getI18n } from "@/i18n/server";
import { GraffitiIcon, type GraffitiIconName } from "@/components/decorative/graffiti-icon";
import { MENU_DEL_DIA } from "@/lib/site-data";

type Promo = {
  id: string;
  icon: GraffitiIconName;
  when: string;
  title: string;
  deal: string;
  text: string;
  cta?: { label: string; href: string };
};

/**
 * Las promos vigentes al final de la carta. Reutiliza los textos de cada promo
 * de la home (messages.thursday, menuDelDia, margaritas, fries) para que
 * al cambiar una se actualice en los dos sitios.
 */
export async function PromosGrid() {
  const { t } = await getI18n();

  const promos: Promo[] = [
    {
      id: "jueves",
      icon: "flame",
      when: t.thursday.eyebrow,
      title: `${t.thursday.line1} ${t.thursday.line2}`,
      deal: t.thursday.badge,
      text: t.thursday.terms,
    },
    {
      id: "menu-del-dia",
      icon: "burger",
      when: `${t.menuDelDia.daysLabel} · ${MENU_DEL_DIA.from} – ${MENU_DEL_DIA.to}`,
      title: t.menuDelDia.heading,
      deal: MENU_DEL_DIA.price,
      text: `${t.menuDelDia.includes}. ${t.menuDelDia.note}`,
    },
    {
      id: "margaritas",
      icon: "margarita",
      when: t.margaritas.eyebrow,
      title: `${t.margaritas.title} ${t.margaritas.frozen}`,
      deal: t.margaritas.deal,
      text: `${t.margaritas.flavors.join(" · ")}. ${t.margaritas.responsible}`,
    },
    {
      id: "patatas",
      icon: "fries",
      when: t.fries.eyebrow,
      title: t.fries.marquee[0],
      deal: `${t.fries.marquee[1]}`,
      text: `${t.fries.steps.join(" → ")}. ${t.fries.disclaimer}`,
    },
  ];

  return (
    <section id="promos" className="scroll-mt-36">
      <div className="mb-6 flex items-end gap-3 border-b border-mr-cream/10 pb-4">
        <GraffitiIcon name="promo" className="size-12 -rotate-6 sm:size-16" />
        <div>
          <h2 className="font-display text-4xl leading-[0.85] text-mr-cream sm:text-5xl">{t.carta.promosTitle}</h2>
          <p className="mt-2 text-sm text-mr-cream/60">{t.carta.promosIntro}</p>
        </div>
        <span className="ml-auto font-tag text-xs tracking-widest text-mr-yellow/70">
          {String(promos.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {promos.map((promo, i) => (
          <li
            key={promo.id}
            className="group relative flex flex-col gap-3 rounded-xl border border-mr-cream/10 bg-white/[0.03] p-5 transition-colors hover:border-mr-yellow/40"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="font-tag text-[11px] tracking-widest text-mr-yellow/80">{promo.when}</span>
              <GraffitiIcon
                name={promo.icon}
                className="size-10 shrink-0 -rotate-6 transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110"
              />
            </div>
            <h3 className="font-display text-2xl leading-[0.9] text-mr-cream sm:text-3xl">{promo.title}</h3>
            <span
              className={`self-start rounded-full border-2 border-mr-black bg-mr-yellow px-3 py-1 font-tag text-xs tracking-wide text-mr-black shadow-[0_3px_0_0_rgba(0,0,0,1)] ${
                i % 2 ? "rotate-2" : "-rotate-2"
              }`}
            >
              {promo.deal}
            </span>
            <p className="text-xs leading-relaxed text-mr-cream/60 sm:text-sm">{promo.text}</p>
            {promo.cta && (
              <a
                href={promo.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto self-start font-tag text-xs tracking-wide text-mr-yellow underline-offset-4 hover:underline"
              >
                {promo.cta.label} ↗
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
