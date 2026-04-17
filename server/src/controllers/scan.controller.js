import Item from "../models/item.model.js";
import User from "../models/user.model.js";

export const scanItem = async (req, res) => {
  try {
    const { code } = req.params;

    const item = await Item.findOne({ uniqueCode: code });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    const user = await User.findById(item.userId);

    // 🔐 Mask phone/email (for now email masking)
    const email = user.email;
    const maskedEmail = email.replace(/(.{2}).+(@.+)/, "$1****$2");

    res.json({
      itemName: item.itemName,
      category: item.category,
      description: item.description,
      owner: {
        name: user.name,
        email: maskedEmail,
      },
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};