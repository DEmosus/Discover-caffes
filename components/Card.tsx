"use client";
import { CoffeeStore } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface CardProps {
  store: CoffeeStore;
}

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=800&q=80";

const Card = ({ store }: CardProps) => {
  const router = useRouter();

  const handleClick = () => {
    const params = new URLSearchParams({
      name: store.name ?? "",
      address: store.address ?? "",
      locality: store.locality ?? "",
      imgUrl: store.imgUrl ?? "",
    });
    router.push(`/coffee-store/${store.id}?${params.toString()}`);
  };

  return (
    <div onClick={handleClick} className="block group cursor-pointer">
      <div className="glass rounded-2xl overflow-hidden transition-transform duration-200 group-hover:-translate-y-1">
        <div className="relative w-full aspect-[5/3]">
          <Image
            src={store.imgUrl || FALLBACK_IMG}
            alt={store.name}
            fill
            className="object-cover"
            unoptimized
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <div className="px-4 py-3">
          <h3 className="text-white font-semibold text-base truncate text-shadow">
            {store.name}
          </h3>
          {store.locality && (
            <p className="text-gray-300 text-xs mt-0.5 truncate">
              {store.locality}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
