import express from "express";
import { createItem, getUserItems, getItemById } from "../controllers/item.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createItem);
router.get("/", protect, getUserItems);
router.get("/:id", protect, getItemById);

export default router;