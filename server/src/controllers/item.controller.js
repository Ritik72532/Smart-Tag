import Item from "../models/item.model.js";
import crypto from "crypto";
import QRCode from "qrcode";

export const createItem = async (req, res) => {
  try {
    const { itemName, category, description } = req.body;

    const uniqueCode = crypto.randomBytes(6).toString("hex");

    // 🔗 Create public URL
    const scanUrl = `${process.env.BASE_URL}/scan/${uniqueCode}`;

    // 🎯 Generate QR
    const qrCode = await QRCode.toDataURL(scanUrl);

    const item = await Item.create({
      userId: req.user.id,
      itemName,
      category,
      description,
      uniqueCode,
      qrCode,
    });

    res.status(201).json(item);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// GET ALL USER ITEMS
export const getUserItems = async (req, res) => {
  try {
    const items = await Item.find({ userId: req.user.id });

    res.json(items);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET SINGLE ITEM
export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    res.json(item);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};