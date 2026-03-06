import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import { sampleProducts } from "./sampleProducts.js";

dotenv.config();

const seedProducts = async () => {
  await connectDB();

  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log(`Inserted ${sampleProducts.length} clothing products`);

  await mongoose.connection.close();
};

seedProducts();
