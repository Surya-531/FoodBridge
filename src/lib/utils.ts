import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { donationImpact } from "@/data/stats";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}

export function getProgressPercent(raised: number, goal: number): number {
  return Math.min(Math.round((raised / goal) * 100), 100);
}

export function getDonationImpact(amount: number): string {
  const tiers = Object.keys(donationImpact)
    .map(Number)
    .sort((a, b) => a - b);
  const tier = tiers.reduce((best, current) => (amount >= current ? current : best), tiers[0]);
  return donationImpact[tier];
}
