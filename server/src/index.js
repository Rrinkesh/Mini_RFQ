import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { seedDatabase } from "./seed.js";
import productRoutes from "./routes/productRoutes.js";
import rfqRoutes from "./routes/rfqRoutes.js";
import quoteRoutes from "./routes/quoteRoutes.js";

const app = express();
const PORT = process.env.PORT;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/products", productRoutes);
app.use("/api/rfqs/:id/quotes", quoteRoutes);
app.use("/api/rfqs", rfqRoutes);

app.use((req, res) =>
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` })
);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Something went wrong on the server." });
});

async function start() {
  try {
    await connectDB();
    await seedDatabase();
    app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
}

start();
