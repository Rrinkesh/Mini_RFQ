import { Router } from "express";
import { createRFQ, getRFQById, getRFQs } from "../controllers/rfqController.js";

const router = Router();

router.get("/", getRFQs);
router.post("/", createRFQ);
router.get("/:id", getRFQById);

export default router;
