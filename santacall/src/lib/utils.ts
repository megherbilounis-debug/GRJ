import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { OrderStatus, OrderType } from "@prisma/client";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCentsToCurrency = (value: number, currency = "EUR") =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
  }).format(value / 100);

export const formatOrderStatus = (status: OrderStatus) => {
  switch (status) {
    case "PENDING_PAYMENT":
      return "En attente du paiement";
    case "PAID":
      return "Payée";
    case "PROCESSING":
      return "En production";
    case "READY":
      return "Prête";
    case "FAILED":
      return "Echec";
    default:
      return status;
  }
};

export const formatOrderType = (type: OrderType) =>
  type === "CALL"
    ? "Appel vidéo simulé + vidéo"
    : "Vidéo personnalisée du Père Noël";
