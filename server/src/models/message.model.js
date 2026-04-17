import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Item",
    required: true,
  },
  senderType: {
    type: String,
    enum: ["finder", "owner"],
    default: "finder",
  },
  message: {
    type: String,
    required: true,
  },
}, { timestamps: true });

export default mongoose.model("Message", messageSchema);