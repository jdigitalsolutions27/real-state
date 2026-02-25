"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type PropertyStore = {
  favorites: string[];
  compare: string[];
  toggleFavorite: (slug: string) => void;
  addToCompare: (slug: string) => { ok: boolean; reason?: string };
  removeFromCompare: (slug: string) => void;
  clearCompare: () => void;
};

export const usePropertyStore = create<PropertyStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      compare: [],
      toggleFavorite: (slug) => {
        const favorites = get().favorites;
        const next = favorites.includes(slug)
          ? favorites.filter((item) => item !== slug)
          : [...favorites, slug];
        set({ favorites: next });
      },
      addToCompare: (slug) => {
        const compare = get().compare;
        if (compare.includes(slug)) {
          return { ok: false, reason: "Already added" };
        }
        if (compare.length >= 3) {
          return { ok: false, reason: "You can compare up to 3 properties" };
        }
        set({ compare: [...compare, slug] });
        return { ok: true };
      },
      removeFromCompare: (slug) => {
        set({ compare: get().compare.filter((item) => item !== slug) });
      },
      clearCompare: () => set({ compare: [] }),
    }),
    {
      name: "apex-property-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

