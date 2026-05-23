import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const PLATFORM_FEE_RATE = 0.1;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculatePlatformFee(baseAmount: number) {
  return Math.round(baseAmount * PLATFORM_FEE_RATE);
}

export function calculateStudentTotal(baseAmount: number) {
  return baseAmount + calculatePlatformFee(baseAmount);
}

export function calculateLandlordPayout(totalPaid: number) {
  return Math.round(totalPaid * 0.9);
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium"
  }).format(new Date(date));
}

export function genderLabel(gender: string) {
  const labels: Record<string, string> = {
    male: "Male",
    female: "Female",
    mixed: "Mixed",
    no_preference: "No preference"
  };

  return labels[gender] ?? gender;
}

export function preferenceLabel(value: string) {
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function totalAvailableUnits(units: { availableUnits: number }[]) {
  return units.reduce((sum, unit) => sum + unit.availableUnits, 0);
}

export function truncate(text: string, maxLength: number) {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trim()}...`;
}
