import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function createRef(prefix: string) {
  return `${prefix.toUpperCase()}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")}`;
}

