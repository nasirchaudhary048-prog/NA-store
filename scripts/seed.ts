/**
 * Seed script — populates MongoDB with the bundled demo catalog.
 * Run with: npm run seed  (requires MONGODB_URI in .env.local)
 */
import mongoose from "mongoose";
import "dotenv/config";
import Product from "../models/Product";
import Category from "../models/Category";
import { products } from "../data/products";
import { categories } from "../data/categories";

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is not set. Add it to .env.local first.");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB.");

  await Category.deleteMany({});
  await Category.insertMany(categories.map(({ id, ...rest }) => rest));
  console.log(`Seeded ${categories.length} categories.`);

  await Product.deleteMany({});
  await Product.insertMany(
    products.map(({ id, ...rest }) => ({ ...rest, specifications: rest.specifications }))
  );
  console.log(`Seeded ${products.length} products.`);

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
