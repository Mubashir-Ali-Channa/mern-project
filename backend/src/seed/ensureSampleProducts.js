import Product from "../models/Product.js";
import { sampleProducts } from "./sampleProducts.js";

const ensureSampleProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(sampleProducts);
    console.log(`Inserted ${sampleProducts.length} sample products`);
    return;
  }

  let synced = 0;
  for (const sample of sampleProducts) {
    const existing = await Product.findOne({ name: sample.name });
    if (!existing) {
      await Product.create(sample);
      synced += 1;
      continue;
    }

    existing.category = sample.category;
    existing.description = sample.description;
    existing.detailedDescription = sample.detailedDescription;
    existing.images = sample.images;
    existing.price = sample.price;
    existing.discountPrice = sample.discountPrice;
    existing.sizes = sample.sizes;
    existing.colors = sample.colors;
    existing.countInStock = Math.max(existing.countInStock, sample.countInStock);
    existing.isBestSeller = sample.isBestSeller;
    existing.isActive = true;
    await existing.save();
    synced += 1;
  }

  if (synced > 0) {
    console.log(`Synchronized ${synced} sample products`);
  }
};

export default ensureSampleProducts;
