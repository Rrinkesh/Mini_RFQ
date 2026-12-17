import Product from "../models/Product.js";

// GET /api/products - list all seeded packaging products
export async function getProducts(_req, res, next) {
  try {
    const products = await Product.find().sort({ name: 1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
}
