import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Helper function to format currency
export function formatCurrency(amount) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP", // Colombian Peso
    minimumFractionDigits: 0, // No decimals for whole numbers
    maximumFractionDigits: 0,
  }).format(amount)
}
