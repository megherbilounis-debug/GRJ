import Stripe from "stripe";

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-10-28.acacia",
    })
  : null;

export const PRODUCT_PRICES: Record<"VIDEO" | "CALL", number> = {
  VIDEO: 1990,
  CALL: 2490,
};

export const getPriceIdForType = (type: "VIDEO" | "CALL") => {
  if (type === "VIDEO") {
    return process.env.STRIPE_PRICE_VIDEO;
  }
  return process.env.STRIPE_PRICE_CALL;
};
