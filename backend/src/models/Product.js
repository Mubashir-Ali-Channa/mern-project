import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    detailedDescription: { type: String, default: "", trim: true },
    category: {
      type: String,
      enum: ["Shalwar Kameez", "T-Shirts", "Hoodies", "Pants", "Shirts", "Jackets"],
      required: true
    },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0, default: null },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => Array.isArray(value) && value.length >= 3,
        message: "At least 3 product images are required"
      }
    },
    sizes: {
      type: [String],
      enum: ["S", "M", "L", "XL"],
      default: ["M", "L"]
    },
    colors: {
      type: [String],
      default: ["Black"]
    },
    countInStock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, required: true, min: 0, max: 5, default: 0 },
    numReviews: { type: Number, required: true, min: 0, default: 0 },
    reviews: { type: [reviewSchema], default: [] },
    isBestSeller: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    image: { type: String, default: "" },
    stock: { type: Number, min: 0, default: 0 }
  },
  { timestamps: true }
);

productSchema.pre("save", function normalizeLegacyFields(next) {
  this.image = this.images?.[0] || "";
  this.stock = this.countInStock;
  next();
});

const Product = mongoose.model("Product", productSchema);

export default Product;
