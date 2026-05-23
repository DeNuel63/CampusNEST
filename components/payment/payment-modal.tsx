"use client";

import { CreditCard, Landmark, ReceiptText } from "lucide-react";
import { useState } from "react";
import type { Hostel, HostelUnit } from "@/types";
import { Button } from "@/components/ui/button";
import { calculatePlatformFee, calculateStudentTotal, formatCurrency } from "@/lib/utils";

type PaymentModalProps = {
  hostel: Hostel;
  selectedUnit?: HostelUnit;
  open: boolean;
  onClose: () => void;
};

export function PaymentModal({ hostel, selectedUnit, open, onClose }: PaymentModalProps) {
  const [mode, setMode] = useState<"online" | "offline">("online");

  if (!open) {
    return null;
  }

  const platformFee = calculatePlatformFee(hostel.basePrice);
  const total = calculateStudentTotal(hostel.basePrice);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-gray-950/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-ink">Book {hostel.name}</h2>
            <p className="mt-2 text-sm text-gray-600">
              {selectedUnit?.unitType ?? "Selected unit"} payment breakdown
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

        <div className="mt-5 rounded-lg bg-gray-50 p-4 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-gray-600">Landlord base price</span>
            <span className="font-medium">{formatCurrency(hostel.basePrice)}</span>
          </div>
          <div className="mt-3 flex justify-between gap-3">
            <span className="text-gray-600">CampusNEST fee</span>
            <span className="font-medium">{formatCurrency(platformFee)}</span>
          </div>
          <div className="mt-3 flex justify-between gap-3 border-t border-border pt-3">
            <span className="font-semibold text-ink">Total</span>
            <span className="font-bold text-primary">{formatCurrency(total)}</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode("online")}
            className={`focus-ring rounded-lg border p-4 text-left ${
              mode === "online" ? "border-primary bg-blue-50" : "border-border bg-white"
            }`}
          >
            <CreditCard className="h-5 w-5 text-primary" />
            <span className="mt-2 block text-sm font-semibold text-ink">In-app payment</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("offline")}
            className={`focus-ring rounded-lg border p-4 text-left ${
              mode === "offline" ? "border-primary bg-blue-50" : "border-border bg-white"
            }`}
          >
            <Landmark className="h-5 w-5 text-primary" />
            <span className="mt-2 block text-sm font-semibold text-ink">Offline payment</span>
          </button>
        </div>

        <Button type="button" className="mt-5 w-full">
          <ReceiptText className="h-4 w-4" />
          {mode === "online" ? "Continue to Flutterwave" : "Mark as paid offline"}
        </Button>
      </div>
    </div>
  );
}
