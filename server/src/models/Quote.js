import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema({
  rfq: { type: mongoose.Schema.Types.ObjectId, ref: "RFQ", required: true },
  supplierName: { type: String, required: true, trim: true },
  unitPrice: { type: Number, required: true, min: 0.01 },
  deliveryDays: { type: Number, required: true, min: 1 }
}, { timestamps: true });

export default mongoose.model("Quote", quoteSchema);
