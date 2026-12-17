import Product from "./models/Product.js";

const seedProducts = [
  { name: "Corrugated Boxes", category: "Corrugated", unit: "pcs" },
  { name: "Plastic Bottles", category: "Plastic", unit: "pcs" },
  { name: "BOPP Bags", category: "Flexible", unit: "pcs" },
  { name: "Woven PP Sacks", category: "Woven", unit: "pcs" },
  { name: "Shrink Film", category: "Flexible", unit: "kg" }
];

export async function seedDatabase() {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(seedProducts);
    console.log("Seeded 5 packaging products.");
  }
}
