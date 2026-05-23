"use client";

import type { Hostel } from "@/types";
import { Button } from "@/components/ui/button";

type FavoriteLimitModalProps = {
  open: boolean;
  currentFavorites: Hostel[];
  incomingHostel?: Hostel;
  onReplace: (hostelId: string) => void;
  onClose: () => void;
};

export function FavoriteLimitModal({
  open,
  currentFavorites,
  incomingHostel,
  onReplace,
  onClose
}: FavoriteLimitModalProps) {
  if (!open || !incomingHostel) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-gray-950/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-ink">Favorite limit reached</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              You already have 2 favorites. Remove one to add {incomingHostel.name}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-lg px-2 py-1 text-sm font-medium text-gray-500 hover:bg-gray-100"
          >
            Close
          </button>
        </div>

        <div className="mt-5 grid gap-3">
          {currentFavorites.map((hostel) => (
            <button
              key={hostel.id}
              type="button"
              onClick={() => onReplace(hostel.id)}
              className="focus-ring flex items-center justify-between gap-4 rounded-lg border border-border p-4 text-left transition hover:border-primary/50"
            >
              <span>
                <span className="block font-semibold text-ink">{hostel.name}</span>
                <span className="mt-1 block text-sm text-gray-600">{hostel.address}</span>
              </span>
              <span className="text-sm font-medium text-primary">Replace</span>
            </button>
          ))}
        </div>

        <Button type="button" variant="neutral" className="mt-5 w-full" onClick={onClose}>
          Keep current favorites
        </Button>
      </div>
    </div>
  );
}
