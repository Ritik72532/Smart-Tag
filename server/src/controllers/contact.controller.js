import Message from "../models/message.model.js";
import Item from "../models/item.model.js";
import User from "../models/user.model.js";

export const sendMessage = async (req, res) => {
  try {
    const { code } = req.params;
    const { message } = req.body;

    const item = await Item.findOne({ uniqueCode: code });

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    const newMessage = await Message.create({
      itemId: item._id,
      message,
      senderType: "finder",
    });

    // 🔥 (Future: send email/notification)

    res.status(201).json({
      message: "Message sent successfully",
      data: newMessage,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};