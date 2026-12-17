import mongoose from "mongoose";
import Quote from "../models/Quote.js";
import RFQ from "../models/RFQ.js";

const cleanString = (value) => (typeof value === "string" ? value.trim() : "");

// POST /api/rfqs/:id/quotes - submit a supplier quote for an RFQ
export async function createQuote(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid RFQ ID." });
    }
    if (!(await RFQ.exists({ _id: req.params.id }))) {
      return res.status(404).json({ message: "RFQ not found." });
    }

    const body = req.body || {};
    const supplierName = cleanString(body.supplierName);
    const rawPrice = String(body.unitPrice ?? "").trim();
    const rawDays = String(body.deliveryDays ?? "").trim();
    const unitPrice = Number(rawPrice);
    const deliveryDays = Number(rawDays);

    if (!supplierName) {
      return res.status(400).json({ message: "Supplier name is required." });
    }
    if (!rawPrice || !Number.isFinite(unitPrice) || unitPrice <= 0) {
      return res.status(400).json({ message: "Unit price must be greater than 0." });
    }
    if (!rawDays || !Number.isInteger(deliveryDays) || deliveryDays <= 0) {
      return res.status(400).json({ message: "Delivery days must be a whole number greater than 0." });
    }

    const quote = await Quote.create({
      rfq: req.params.id,
      supplierName,
      unitPrice,
      deliveryDays
    });

    res.status(201).json({ message: "Quote submitted successfully.", quote });
  } catch (error) {
    next(error);
  }
}
