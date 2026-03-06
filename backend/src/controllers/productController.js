import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getProducts = asyncHandler(async (req, res) => {
  const {
    search = "",
    category = "",
    sort = "newest",
    bestSeller = "false",
    inStock = "false",
    page = "1",
    limit = "9"
  } = req.query;

  const currentPage = Math.max(Number(page) || 1, 1);
  const perPage = Math.max(Number(limit) || 9, 1);

  const filter = { isActive: true };
  if (search.trim()) {
    filter.$or = [
      { name: { $regex: search.trim(), $options: "i" } },
      { description: { $regex: search.trim(), $options: "i" } }
    ];
  }
  if (category && category !== "All") filter.category = category;
  if (bestSeller === "true") filter.isBestSeller = true;
  if (inStock === "true") filter.countInStock = { $gt: 0 };

  let sortOption = { createdAt: -1 };
  if (sort === "price_asc") sortOption = { price: 1 };
  if (sort === "price_desc") sortOption = { price: -1 };
  if (sort === "rating_desc") sortOption = { rating: -1, numReviews: -1 };

  const total = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .sort(sortOption)
    .skip((currentPage - 1) * perPage)
    .limit(perPage);

  res.json({
    products,
    page: currentPage,
    pages: Math.ceil(total / perPage) || 1,
    total
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (typeof payload.stock === "number" && payload.countInStock == null) {
    payload.countInStock = payload.stock;
  }
  if (payload.image && (!payload.images || payload.images.length === 0)) {
    payload.images = [payload.image, payload.image, payload.image];
  }
  const product = await Product.create(payload);
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const payload = { ...req.body };
  if (typeof payload.stock === "number" && payload.countInStock == null) {
    payload.countInStock = payload.stock;
  }
  if (payload.image && (!payload.images || payload.images.length === 0)) {
    payload.images = [payload.image, payload.image, payload.image];
  }
  Object.assign(product, payload);
  const updated = await product.save();
  res.json(updated);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  product.isActive = false;
  await product.save();
  res.json({ message: "Product deleted" });
});

export const getAdminProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

export const getRelatedProducts = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error("Product not found");
  }

  const related = await Product.find({
    _id: { $ne: product._id },
    category: product.category,
    isActive: true
  })
    .sort({ rating: -1, createdAt: -1 })
    .limit(4);

  res.json(related);
});
