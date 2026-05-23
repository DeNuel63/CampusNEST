"use client";

import { useEffect, useMemo, useState } from "react";
import type { Hostel } from "@/types";

const STORAGE_KEY = "campusnest:favorites";
const FAVORITE_LIMIT = 2;

type FavoriteLimitState = {
  incomingHostelId: string;
  currentFavoriteIds: string[];
} | null;

export function useFavorites(hostels: Hostel[], initialFavoriteIds: string[] = []) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(initialFavoriteIds.slice(0, FAVORITE_LIMIT));
  const [limitState, setLimitState] = useState<FavoriteLimitState>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setFavoriteIds(JSON.parse(saved).slice(0, FAVORITE_LIMIT));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const favorites = useMemo(
    () => favoriteIds.map((id) => hostels.find((hostel) => hostel.id === id)).filter(Boolean) as Hostel[],
    [favoriteIds, hostels]
  );

  function toggleFavorite(hostelId: string) {
    setLimitState(null);
    setFavoriteIds((current) => {
      if (current.includes(hostelId)) {
        return current.filter((id) => id !== hostelId);
      }

      if (current.length >= FAVORITE_LIMIT) {
        setLimitState({ incomingHostelId: hostelId, currentFavoriteIds: current });
        return current;
      }

      return [...current, hostelId];
    });
  }

  function replaceFavorite(removeHostelId: string) {
    if (!limitState) {
      return;
    }

    setFavoriteIds((current) => [
      ...current.filter((id) => id !== removeHostelId),
      limitState.incomingHostelId
    ].slice(0, FAVORITE_LIMIT));
    setLimitState(null);
  }

  return {
    favoriteIds,
    favorites,
    limitState,
    toggleFavorite,
    replaceFavorite,
    clearLimitState: () => setLimitState(null)
  };
}
