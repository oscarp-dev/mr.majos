import { getI18n } from "@/i18n/server";
import { SpotlightCard } from "./spotlight-card";

/** El plato insignia (Sugar Daddy), entre los entrantes y las burgers. */
export async function FeaturedDishCard() {
  const { menu } = await getI18n();
  return <SpotlightCard id="insignia" dish={menu.featured} preload />;
}
