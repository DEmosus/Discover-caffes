import { CoffeeStore } from "@/types";
import { create } from "zustand";

interface StoreState {
  latLong: string;
  coffeeStores: CoffeeStore[];
  setLatLong: (latLong: string) => void;
  setCoffeeStores: (stores: CoffeeStore[]) => void;
}

export const useStore = create<StoreState>((set) => ({
  latLong: "",
  coffeeStores: [],
  setLatLong: (latLong) => set({ latLong }),
  setCoffeeStores: (coffeeStores) => set({ coffeeStores }),
}));
