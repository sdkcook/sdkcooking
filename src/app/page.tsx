import { getFeaturedDishes, getAllDishes } from "@/lib/content";
import { HomeClient } from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const featured = getFeaturedDishes();
  const recent = getAllDishes().slice(0, 9);
  return <HomeClient featured={featured} recent={recent} />;
}