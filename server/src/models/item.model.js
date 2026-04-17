import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  itemName: {
    type: String,
    required: true,
  },
  category: {
    type: String,
  },
  description: {
    type: String,
  },
  uniqueCode: {
    type: String,
    unique: true,
  },
  qrCode: {
  type: String,
}
}, { timestamps: true });

export default mongoose.model("Item", itemSchema);