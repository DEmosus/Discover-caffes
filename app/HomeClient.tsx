"use client";
import Banner from "@/components/Banner";
import Card from "@/components/Card";
import { CardGridSkeleton } from "@/components/CardSkeleton";
import useTrackLocation from "@/hooks/use-track-location";
import { useStore } from "@/store/useStore";
import { CoffeeStore } from "@/types";
import Image from "next/image";
import { useEffect, useState } from "react";

interface HomeClientProps {
  nairobiCafes: CoffeeStore[];
}

export default function HomeClient({ nairobiCafes }: HomeClientProps) {
  const { handleTrackLocation, locationErrorMsg, isFindingLocation } =
    useTrackLocation();
  const [coffeeStoresError, setCoffeeStoresError] = useState<string | null>(
    null,
  );
  const [isLoadingNearby, setIsLoadingNearby] = useState(false);
  const { coffeeStores, latLong, setCoffeeStores } = useStore();

  useEffect(() => {
    if (!latLong) return;
    const fetchNearby = async () => {
      setIsLoadingNearby(true);
      try {
        const res = await fetch(
          `/api/getCoffeeStoresByLocation?latLong=${latLong}&limit=30`,
        );
        const data: CoffeeStore[] = await res.json();
        setCoffeeStores(data);
      } catch (err: any) {
        setCoffeeStoresError(err.message);
      } finally {
        setIsLoadingNearby(false);
      }
    };
    fetchNearby();
  }, [latLong, setCoffeeStores]);

  return (
    <div className="min-h-screen">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* ── Hero ── */}
        <div className="pt-12 sm:pt-16 lg:pt-24">
          {/* Two-column on lg+, stacked below */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-12">
            {/* Text + CTA */}
            <div className="relative z-10 flex-1 min-w-0">
              <Banner
                buttonText={
                  isFindingLocation ? "Locating…" : "Find cafés near me"
                }
                handleOnClick={handleTrackLocation}
              />
              {locationErrorMsg && (
                <p className="mt-3 text-red-300 text-sm">{locationErrorMsg}</p>
              )}
              {coffeeStoresError && (
                <p className="mt-3 text-red-300 text-sm">{coffeeStoresError}</p>
              )}
            </div>

            {/* Illustration — visible at all sizes, scales with container */}
            <div className="flex justify-center lg:justify-end flex-shrink-0 w-full lg:w-auto">
              <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
                <Image
                  src="/static/barista.svg"
                  alt="Barista illustration"
                  width={560}
                  height={480}
                  priority
                  className="w-full h-auto opacity-90 drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Nearby cafés ── */}
        {(isLoadingNearby || coffeeStores.length > 0) && (
          <section className="mt-16 sm:mt-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-100 text-shadow mb-6 sm:mb-8">
              Cafés near me
            </h2>
            {isLoadingNearby ? (
              <CardGridSkeleton count={6} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {coffeeStores.map((store) => (
                  <Card key={store.id} store={store} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* ── Nairobi cafés ── */}
        {nairobiCafes.length > 0 && (
          <section className="mt-16 sm:mt-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-100 text-shadow mb-6 sm:mb-8">
              Nairobi Cafés
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {nairobiCafes.map((store) => (
                <Card key={store.id} store={store} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
