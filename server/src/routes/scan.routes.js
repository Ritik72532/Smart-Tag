import express from "express";
import { scanItem } from "../controllers/scan.controller.js";

const router = express.Router();

router.get("/:code", scanItem);

export default router;