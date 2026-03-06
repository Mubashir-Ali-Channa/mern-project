import asyncHandler from "../utils/asyncHandler.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import getStripeClient from "../config/stripe.js";

const SHIPPING_COST = 5;
const TAX_RATE = 0.1;
const generateCodSessionId = () => `cod_${Date.now()}_${Math.floor(Math.random() * 1000000)}`;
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
  const validItems = [];
  for (const item of cartItems) {
    const product = await Product.findById(item.product);
    if (!product || !product.isActive) {
      throw new Error("Product no longer available");
    }
    if (item.quantity < 1 || item.quantity > product.countInStock) {
      throw new Error(`Invalid quantity for ${product.name}`);
    }
    const finalPrice = getFinalPrice(product);
    validItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0] || "",
      price: finalPrice,
      quantity: Number(item.quantity),
      selectedSize: item.selectedSize || "",
      selectedColor: item.selectedColor || ""
    });
  }
  return validItems;
};

export const createOrderFromStripeSession = asyncHandler(async (req, res) => {
  const { sessionId, cartItems, shippingAddress } = req.body;

  if (!sessionId || !Array.isArray(cartItems) || cartItems.length === 0) {
    res.status(400);
    throw new Error("Session and cart are required");
  }

  if (!shippingAddress?.address || !shippingAddress?.city || !shippingAddress?.country) {
    res.status(400);
    throw new Error("Shipping address is incomplete");
  }

  const existing = await Order.findOne({ "paymentResult.sessionId": sessionId });
  if (existing) {
    return res.json(existing);
  }

  const stripe = getStripeClient();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.payment_status !== "paid") {
    res.status(400);
    throw new Error("Payment not completed");
  }

  const isOwner =
    session.metadata?.userId === req.user._id.toString() ||
    session.client_reference_id === req.user._id.toString();
  if (!isOwner) {
    res.status(403);
    throw new Error("Invalid session owner");
  }

  const items = await validateAndBuildItems(cartItems);
  const { itemsPrice, shippingPrice, taxPrice, totalPrice } = calculateTotals(items);
  const expectedCents = Math.round(totalPrice * 100);
  if (expectedCents !== session.amount_total) {
    res.status(400);
    throw new Error("Payment total mismatch");
  }

  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { countInStock: -item.quantity, stock: -item.quantity }
    });
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    paymentMethod: "stripe",
    paymentResult: {
      sessionId,
      paymentIntentId: session.payment_intent || ""
    },
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: true,
    paidAt: new Date(),
    paymentStatus: "Paid",
    orderStatus: "Processing",
    status: "processing"
  });

  res.status(201).json(order);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

export const createCodOrder = asyncHandler(async (req, res) => {
  const { cartItems, shippingAddress } = req.body;

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    res.status(400);
    throw new Error("Cart is required");
  }

  if (!shippingAddress?.address || !shippingAddress?.city || !shippingAddress?.country) {
    res.status(400);
    throw new Error("Shipping address is incomplete");
  }

  const items = await validateAndBuildItems(cartItems);
  const { itemsPrice, shippingPrice, taxPrice, totalPrice } = calculateTotals(items);

  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { countInStock: -item.quantity, stock: -item.quantity }
    });
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    paymentMethod: "cash_on_delivery",
    paymentResult: {
      sessionId: generateCodSessionId(),
      paymentIntentId: ""
    },
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: false,
    paymentStatus: "Pending",
    orderStatus: "Processing",
    status: "processing"
  });

  res.status(201).json(order);
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name email");
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  if (req.user.role !== "admin" && order.user._id.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Access denied");
  }
  res.json(order);
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });
  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus } = req.body;
  const allowed = ["Processing", "Shipped", "Delivered"];
  if (!allowed.includes(orderStatus)) {
    res.status(400);
    throw new Error("Invalid orderStatus");
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  order.orderStatus = orderStatus;
  order.status = orderStatus.toLowerCase();
  if (orderStatus === "Delivered") {
    order.isDelivered = true;
    order.deliveredAt = new Date();
    if (["cash_on_delivery", "cod"].includes(order.paymentMethod) && !order.isPaid) {
      order.isPaid = true;
      order.paidAt = new Date();
      order.paymentStatus = "Paid";
    }
  }

  await order.save();
  res.json(order);
});
