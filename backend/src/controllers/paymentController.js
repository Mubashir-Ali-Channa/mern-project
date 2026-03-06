import asyncHandler from "../utils/asyncHandler.js";
import getStripeClient from "../config/stripe.js";
import Product from "../models/Product.js";

const SHIPPING_COST = 5;
const TAX_RATE = 0.1;
const getFinalPrice = (product) =>
  product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price
    ? product.discountPrice
    : product.price;

const calculateTotals = (items) => {
  const itemsPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : SHIPPING_COST;
  const taxPrice = Number((itemsPrice * TAX_RATE).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));
  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
};

const validateAndBuildItems = async (cartItems) => {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new Error("Cart is empty");
  }

  const validatedItems = [];
  for (const item of cartItems) {
    const product = await Product.findById(item.product);
    if (!product || !product.isActive) {
      throw new Error("One or more products are no longer available");
    }
    if (item.quantity < 1 || item.quantity > product.countInStock) {
      throw new Error(`Invalid quantity for ${product.name}`);
    }

    const finalPrice = getFinalPrice(product);
    validatedItems.push({
      product: product._id.toString(),
      name: product.name,
      image: product.images?.[0] || "",
      price: finalPrice,
      quantity: Number(item.quantity)
    });
  }
  return validatedItems;
};

export const createCheckoutSession = asyncHandler(async (req, res) => {
  const { cartItems } = req.body;
  const items = await validateAndBuildItems(cartItems);
  const { shippingPrice, taxPrice } = calculateTotals(items);

  const lineItems = items.map((item) => ({
    price_data: {
      currency: "usd",
      unit_amount: Math.round(item.price * 100),
      product_data: {
        name: item.name,
        images: item.image ? [item.image] : [],
        metadata: { productId: item.product }
      }
    },
    quantity: item.quantity
  }));

  if (shippingPrice > 0) {
    lineItems.push({
      price_data: {
        currency: "usd",
        unit_amount: Math.round(shippingPrice * 100),
        product_data: { name: "Shipping" }
      },
      quantity: 1
    });
  }

  if (taxPrice > 0) {
    lineItems.push({
      price_data: {
        currency: "usd",
        unit_amount: Math.round(taxPrice * 100),
        product_data: { name: "Tax" }
      },
      quantity: 1
    });
  }

  const stripe = getStripeClient();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${process.env.CLIENT_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.CLIENT_URL}/checkout?canceled=1`,
    client_reference_id: req.user._id.toString(),
    metadata: { userId: req.user._id.toString() }
  });

  res.status(201).json({ url: session.url, sessionId: session.id });
});

export const verifyCheckoutSession = asyncHandler(async (req, res) => {
  const { sessionId } = req.body;
  if (!sessionId) {
    res.status(400);
    throw new Error("Session ID is required");
  }

  const stripe = getStripeClient();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const isOwner =
    session.metadata?.userId === req.user._id.toString() ||
    session.client_reference_id === req.user._id.toString();

  if (!isOwner) {
    res.status(403);
    throw new Error("This session does not belong to you");
  }

  res.json({
    paid: session.payment_status === "paid",
    amountTotal: (session.amount_total || 0) / 100,
    paymentIntentId: session.payment_intent || ""
  });
});
