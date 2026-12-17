import { Router } from "express";
import { createQuote } from "../controllers/quoteController.js";

const router = Router({ mergeParams: true });

router.post("/", createQuote);

export default router;
