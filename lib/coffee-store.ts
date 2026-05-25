import fallbackStores from "@/data/caffees.json";
import { CoffeeStore } from "@/types";
import { createApi } from "unsplash-js";

const unsplash = createApi({
  accessKey: process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY!,
});

const FSQ_BASE = "https://places-api.foursquare.com";
const FSQ_HEADERS = {
  accept: "application/json",
  Authorization: `Bearer ${process.env.FOURSQUARE_API_KEY}`,
  "X-Places-Api-Version": "2025-06-17",
};

const getListOfCoffeeStorePhotos = async (): Promise<string[]> => {
  try {
    const photos = await unsplash.search.getPhotos({
      query: "coffee shop",
      perPage: 40,
    });
    return (photos.response?.results ?? []).map((r) => r.urls.small);
  } catch {
    return [];
  }
};

export const fetchCoffeeStores = async (
  latLong = "-1.2853476396363974,36.85792385519786",
  limit = 6,
): Promise<CoffeeStore[]> => {
  const photos = await getListOfCoffeeStorePhotos();

  try {
    const key = process.env.FOURSQUARE_API_KEY;
    if (!key) throw new Error("FOURSQUARE_API_KEY not set");

    const url = `${FSQ_BASE}/places/search?query=${encodeURIComponent("coffee shop")}&ll=${latLong}&limit=${limit}`;
    console.log("[coffee-store] fetching foursquare:", url);

    const response = await fetch(url, { method: "GET", headers: FSQ_HEADERS });
    console.log("[coffee-store] foursquare status:", response.status);

    if (!response.ok) {
      console.error(
        "[coffee-store] foursquare error:",
        response.status,
        await response.text(),
      );
      throw new Error(`Foursquare ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data.results))
      throw new Error("Unexpected response shape");

    return data.results.map(
      (result: Record<string, any>, idx: number): CoffeeStore => ({
        id: result.fsq_place_id ?? result.fsq_id ?? String(idx),
        address:
          result.location?.formatted_address ?? result.location?.address ?? "",
        name: result.name ?? "Unknown",
        locality: result.location?.locality ?? result.location?.region ?? "",
        imgUrl: photos[idx] ?? "",
        categories: result.categories?.map((c: any) => c.name) ?? [],
        distance: result.distance,
        latitude: result.geocodes?.main?.latitude,
        longitude: result.geocodes?.main?.longitude,
      }),
    );
  } catch (err) {
    console.warn("[coffee-store] Foursquare unavailable, using fallback:", err);
    return fallbackStores.map((store, idx) => ({
      id: store.id.toString(),
      name: store.name,
      address: store.address,
      locality: store.locality,
      imgUrl: photos[idx] ?? store.imgUrl,
      categories: [],
    }));
  }
};

export const fetchCoffeeStoreById = async (
  id: string,
): Promise<Partial<CoffeeStore> | null> => {
  try {
    const key = process.env.FOURSQUARE_API_KEY;
    if (!key) return null;

    const url = `${FSQ_BASE}/places/${id}`;
    const response = await fetch(url, { method: "GET", headers: FSQ_HEADERS });

    if (!response.ok) return null;

    const r = await response.json();
    return {
      id: r.fsq_place_id ?? r.fsq_id ?? id,
      name: r.name,
      address: r.location?.formatted_address ?? r.location?.address ?? "",
      locality: r.location?.locality ?? r.location?.region ?? "",
      categories: r.categories?.map((c: any) => c.name) ?? [],
      website: r.website,
      tel: r.tel,
      hours: r.hours?.display,
      hoursOpen: r.hours?.open_now,
      rating: r.rating,
      price: r.price,
      description: r.description,
      latitude: r.geocodes?.main?.latitude,
      longitude: r.geocodes?.main?.longitude,
      tips: r.tips?.map((t: any) => t.text) ?? [],
    };
  } catch {
    return null;
  }
};
