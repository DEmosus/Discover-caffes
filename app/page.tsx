import { fetchCoffeeStores } from "@/lib/coffee-store";
import { CoffeeStore } from "@/types";
import HomeClient from "./HomeClient";

export const metadata = {
  title: "Coffee Masters",
  description: "Discover the best cafés near you",
};

export default async function Home() {
  let nairobiCafes: CoffeeStore[] = [];
  try {
    nairobiCafes = await fetchCoffeeStores();
  } catch (err) {
    console.error("Failed to load Nairobi cafes at build time:", err);
  }
  return <HomeClient nairobiCafes={nairobiCafes} />;
}
