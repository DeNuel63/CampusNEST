"use client";

import { Heart, MessageSquare, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import type { Hostel } from "@/types";
import { FavoriteLimitModal } from "@/components/hostel/favorite-limit-modal";
import { PaymentModal } from "@/components/payment/payment-modal";
import { Button, ButtonLink } from "@/components/ui/button";
import { useFavorites } from "@/hooks/useFavorites";
import { totalAvailableUnits } from "@/lib/utils";

type HostelActionsProps = {
  hostel: Hostel;
  allHostels: Hostel[];
};

export function HostelActions({ hostel, allHostels }: HostelActionsProps) {
  const availableUnits = totalAvailableUnits(hostel.units);
  const firstAvailableUnit = hostel.units.find((unit) => unit.availableUnits > 0);
  const [selectedUnitId, setSelectedUnitId] = useState(firstAvailableUnit?.id ?? hostel.units[0]?.id);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const favorites = useFavorites(allHostels, ["sunrise-court"]);

  const selectedUnit = useMemo(
    () => hostel.units.find((unit) => unit.id === selectedUnitId),
    [hostel.units, selectedUnitId]
  );

  const incomingHostel = favorites.limitState
    ? allHostels.find((item) => item.id === favorites.limitState?.incomingHostelId)
    : undefined;
  const currentFavoriteHostels = favorites.limitState
    ? favorites.limitState.currentFavoriteIds
        .map((id) => allHostels.find((item) => item.id === id))
        .filter(Boolean) as Hostel[]
    : [];

  return (
    <>
      <div className="mt-5 grid gap-3">
        <label>
          <span className="mb-1 block text-sm font-medium text-gray-700">Unit type</span>
          <select
            className="field"
            value={selectedUnitId}
            onChange={(event) => setSelectedUnitId(event.target.value)}
            disabled={availableUnits === 0}
          >
            {hostel.units.map((unit) => (
              <option key={unit.id} value={unit.id} disabled={unit.availableUnits === 0}>
                {unit.unitType} - {unit.availableUnits} left
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-start gap-3 rounded-lg border border-border p-3 text-sm text-gray-700">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-gray-300 text-primary"
            checked={acceptedTerms}
            onChange={(event) => setAcceptedTerms(event.target.checked)}
          />
          <span>I have read and accept the landlord terms for this hostel.</span>
        </label>

        <Button
          type="button"
          disabled={availableUnits === 0 || !acceptedTerms}
          onClick={() => setPaymentOpen(true)}
        >
          {availableUnits === 0 ? "Fully Booked" : "Book This Unit"}
        </Button>
        <ButtonLink href="/chat" variant="secondary">
          <MessageSquare className="h-4 w-4" />
          Message Landlord
        </ButtonLink>
        <ButtonLink href="/roommates/post" variant="neutral">
          <UsersRound className="h-4 w-4" />
          Find a Roommate
        </ButtonLink>
        <Button type="button" variant="ghost" onClick={() => favorites.toggleFavorite(hostel.id)}>
          <Heart
            className={
              favorites.favoriteIds.includes(hostel.id)
                ? "h-4 w-4 fill-accent text-accent"
                : "h-4 w-4"
            }
          />
          {favorites.favoriteIds.includes(hostel.id) ? "Saved" : "Save to Favorites"}
        </Button>
      </div>

      <PaymentModal
        hostel={hostel}
        selectedUnit={selectedUnit}
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
      />
      <FavoriteLimitModal
        open={Boolean(favorites.limitState)}
        currentFavorites={currentFavoriteHostels}
        incomingHostel={incomingHostel}
        onReplace={favorites.replaceFavorite}
        onClose={favorites.clearLimitState}
      />
    </>
  );
}
