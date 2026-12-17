import mongoose from "mongoose";
import Product from "../models/Product.js";
import Quote from "../models/Quote.js";
import RFQ from "../models/RFQ.js";

const cleanString = (value) => (typeof value === "string" ? value.trim() : "");

// GET /api/rfqs - list all RFQs with product info and quote count
export async function getRFQs(_req, res, next) {
  try {
    const rfqs = await RFQ.find()
      .populate("product", "name category unit")
      .sort({ createdAt: -1 })
      .lean();

    const counts = await Quote.aggregate([
      { $group: { _id: "$rfq", count: { $sum: 1 } } }
    ]);
    const countMap = new Map(counts.map((item) => [String(item._id), item.count]));

    res.json(
      rfqs.map((rfq) => ({
        ...rfq,
        quoteCount: countMap.get(String(rfq._id)) || 0
      }))
    );
  } catch (error) {
    next(error);
  }
}

// POST /api/rfqs - create a new RFQ
export async function createRFQ(req, res, next) {
  try {
    const body = req.body || {};
    const buyerName = cleanString(body.buyerName);
    const deliveryCity = cleanString(body.deliveryCity);
    const productId = body.productId;
    const rawQty = String(body.quantity ?? "").trim();
    const quantity = Number(rawQty);
    const notes = cleanString(body.notes);

    if (!buyerName || !deliveryCity) {
      return res.status(400).json({ message: "Buyer name and delivery city are required." });
    }
    if (!mongoose.isValidObjectId(productId) || !(await Product.exists({ _id: productId }))) {
      return res.status(400).json({ message: "Please select a valid product." });
    }
    if (!rawQty || !Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({ message: "Quantity must be a whole number greater than 0." });
    }
    if (notes.length > 255) {
      return res.status(400).json({ message: "Notes cannot exceed 255 characters." });
    }

    const rfq = await RFQ.create({
      product: productId,
      buyerName,
      quantity,
      deliveryCity,
      notes
    });

    res.status(201).json({ message: "RFQ created successfully.", rfqId: rfq._id });
  } catch (error) {
    next(error);
  }
}

// GET /api/rfqs/:id - get one RFQ and its quotes sorted lowest price first
export async function getRFQById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid RFQ ID." });
    }

    const rfq = await RFQ.findById(req.params.id).populate("product", "name category unit");
    if (!rfq) {
      return res.status(404).json({ message: "RFQ not found." });
    }

    const quotes = await Quote.find({ rfq: rfq._id }).sort({ unitPrice: 1, createdAt: 1 });
    res.json({ rfq, quotes });
  } catch (error) {
    next(error);
  }
}