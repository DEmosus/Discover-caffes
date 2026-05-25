"use client";
import { CoffeeStore } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=1200&q=80";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const json = await res.json();
  return Array.isArray(json) ? json[0] : json;
};

const PriceIndicator = ({ price }: { price?: number }) => {
  if (!price) return null;
  return (
    <div className="flex gap-0.5 text-lg font-bold">
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={n <= price ? "text-green-400" : "text-white/20"}
        >
          $
        </span>
      ))}
    </div>
  );
};

const StarRating = ({ rating }: { rating?: number }) => {
  if (!rating) return null;
  const pct = (rating / 10) * 100;
  return (
    <div className="flex items-center gap-2">
      <div className="relative text-2xl leading-none">
        <span className="text-white/20">★★★★★</span>
        <span
          className="absolute inset-0 overflow-hidden text-yellow-400"
          style={{ width: `${pct}%` }}
        >
          ★★★★★
        </span>
      </div>
      <span className="text-gray-200 text-sm font-bold">
        {rating.toFixed(1)}
        <span className="text-gray-400 font-normal">/10</span>
      </span>
    </div>
  );
};

const InfoRow = ({
  icon,
  children,
}: {
  icon: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-start gap-3">
    <span className="text-xl mt-0.5 flex-shrink-0">{icon}</span>
    <div className="min-w-0">{children}</div>
  </div>
);

export default function CoffeeStorePage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params?.id as string;

  // Seed immediately from URL params — works for both Nairobi and nearby cafés
  const urlName = searchParams?.get("name") ?? "";
  const urlAddress = searchParams?.get("address") ?? "";
  const urlLocality = searchParams?.get("locality") ?? "";
  const urlImgUrl = searchParams?.get("imgUrl") ?? "";

  const [store, setStore] = useState<Partial<CoffeeStore>>({
    id,
    name: urlName,
    address: urlAddress,
    locality: urlLocality,
    imgUrl: urlImgUrl,
  });
  const [votingCount, setVotingCount] = useState(0);
  const [isUpvoting, setIsUpvoting] = useState(false);
  const [details, setDetails] = useState<Partial<CoffeeStore> | null>(null);
  const [readyToFetch, setReadyToFetch] = useState(false);
  const hasRegistered = useRef(false);

  // Register in Airtable as soon as we have a name (immediately from URL)
  useEffect(() => {
    if (!id || !urlName || hasRegistered.current) return;
    hasRegistered.current = true;
    const register = async () => {
      try {
        await fetch("/api/createCoffeeStore", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id,
            name: urlName,
            address: urlAddress,
            locality: urlLocality,
            imgUrl: urlImgUrl,
            voting: 0,
          }),
        });
      } finally {
        setReadyToFetch(true);
      }
    };
    register();
  }, [id, urlName, urlAddress, urlLocality, urlImgUrl]);

  // Fetch voting count from Airtable after registration
  const { data: airtableRecord } = useSWR<CoffeeStore | null>(
    readyToFetch && id ? `/api/getCoffeeStoreById?id=${id}` : null,
    fetcher,
    { shouldRetryOnError: false, revalidateOnFocus: false },
  );

  useEffect(() => {
    if (airtableRecord) {
      setStore((prev) => ({ ...prev, ...airtableRecord }));
      setVotingCount(airtableRecord.voting ?? 0);
    }
  }, [airtableRecord]);

  // Fetch rich Foursquare details in the background
  useEffect(() => {
    if (!id) return;
    fetch(`/api/getCoffeeStoreDetails?id=${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setDetails(d))
      .catch(() => {});
  }, [id]);

  const handleUpvote = async () => {
    if (isUpvoting) return;
    setIsUpvoting(true);
    try {
      const res = await fetch("/api/upVoteCoffeeStoreById", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const result = await res.json();
      if (result?.length > 0) setVotingCount((c) => c + 1);
    } finally {
      setIsUpvoting(false);
    }
  };

  const name = details?.name || store.name || "";
  const address = details?.address || store.address || "";
  const locality = details?.locality || store.locality || "";
  const imgUrl = store.imgUrl || "";

  // Only show full-screen loader if we have nothing at all
  if (!name) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl animate-pulse">Loading café…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-200 hover:text-white font-semibold text-sm mb-8 transition-colors"
        >
          ← Back home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* LEFT: image + name + categories + tips */}
          <div>
            <h1 className="text-4xl font-bold text-white text-shadow mb-5 leading-tight">
              {name}
            </h1>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[5/3]">
              <Image
                src={imgUrl || FALLBACK_IMG}
                alt={name}
                fill
                className="object-cover"
                priority
                unoptimized
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            {/* Category tags */}
            {details?.categories && details.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {details.categories.map((cat) => (
                  <span
                    key={cat}
                    className="glass px-3 py-1 rounded-full text-xs text-gray-200 font-medium"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}

            {/* Description */}
            {details?.description && (
              <p className="text-gray-300 text-sm leading-relaxed mt-4">
                {details.description}
              </p>
            )}

            {/* Tips */}
            {details?.tips && details.tips.length > 0 && (
              <div className="mt-6">
                <h3 className="text-white font-semibold text-xs uppercase tracking-widest mb-3 opacity-60">
                  What people say
                </h3>
                <div className="space-y-3">
                  {details.tips.slice(0, 3).map((tip, i) => (
                    <div
                      key={i}
                      className="glass rounded-xl p-4 text-gray-200 text-sm italic leading-relaxed"
                    >
                      &quot;{tip}&quot;
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: info cards */}
          <div className="space-y-4 mt-0 lg:mt-14">
            {/* Main details card */}
            <div className="glass rounded-2xl p-6 flex flex-col gap-4">
              {/* Rating + Price */}
              {(details?.rating || details?.price) && (
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <StarRating rating={details?.rating} />
                  <PriceIndicator price={details?.price} />
                </div>
              )}

              {/* Open/Closed + Hours */}
              {details?.hours && (
                <InfoRow icon="🕐">
                  <p className="text-gray-100 font-semibold text-sm">
                    {details.hours}
                  </p>
                  {details.hoursOpen !== undefined && (
                    <span
                      className={`text-xs font-bold ${details.hoursOpen ? "text-green-400" : "text-red-400"}`}
                    >
                      {details.hoursOpen ? "● Open now" : "● Closed"}
                    </span>
                  )}
                </InfoRow>
              )}

              {/* Address */}
              {address && (
                <InfoRow icon="📍">
                  <p className="text-gray-100 font-semibold text-sm">
                    {address}
                  </p>
                </InfoRow>
              )}

              {/* Locality */}
              {locality && (
                <InfoRow icon="🗺">
                  <p className="text-gray-100 text-sm">{locality}</p>
                </InfoRow>
              )}

              {/* Distance */}
              {details?.distance && (
                <InfoRow icon="📏">
                  <p className="text-gray-200 text-sm font-medium">
                    {details.distance < 1000
                      ? `${details.distance}m away`
                      : `${(details.distance / 1000).toFixed(1)}km away`}
                  </p>
                </InfoRow>
              )}

              {/* Phone */}
              {details?.tel && (
                <InfoRow icon="📞">
                  <a
                    href={`tel:${details.tel}`}
                    className="text-cyan-300 hover:text-cyan-200 font-semibold text-sm transition-colors"
                  >
                    {details.tel}
                  </a>
                </InfoRow>
              )}

              {/* Website */}
              {details?.website && (
                <InfoRow icon="🌐">
                  <a
                    href={details.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 hover:text-cyan-200 font-semibold text-sm break-all transition-colors"
                  >
                    {details.website.replace(/^https?:\/\//, "")}
                  </a>
                </InfoRow>
              )}
            </div>

            {/* Upvote card */}
            <div className="glass rounded-2xl p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src="/static/icons/star.svg"
                  alt="votes"
                  width={28}
                  height={28}
                />
                <div>
                  <p className="text-white font-bold text-3xl leading-none">
                    {votingCount}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">community votes</p>
                </div>
              </div>
              <button
                className="btn-upvote"
                onClick={handleUpvote}
                disabled={isUpvoting}
              >
                {isUpvoting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />{" "}
                    Voting…
                  </>
                ) : (
                  <>⬆ Upvote</>
                )}
              </button>
            </div>

            {/* Google Maps link */}
            {details?.latitude && details?.longitude && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${details.latitude},${details.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-2xl p-4 flex items-center gap-3 hover:bg-white/30 transition-colors group"
              >
                <span className="text-2xl">🗺️</span>
                <span className="text-gray-200 font-semibold text-sm group-hover:text-white transition-colors">
                  Open in Google Maps
                </span>
                <span className="ml-auto text-gray-400 group-hover:text-white">
                  →
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
