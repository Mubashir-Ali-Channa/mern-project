import Stripe from "stripe";

let stripeClient = null;

export const isStripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);

const getStripeClient = () => {
  if (!isStripeConfigured()) {
    throw new Error("Stripe is not configured");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20"
    });
  }

  return stripeClient;
};

export default getStripeClient;
