import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Weapons", "Vehicles", "Communications", "Medical", "Other"],
      default: "Other",
    },
    quantity: { type: Number, default: 1 },
    base: { type: String, required: true },
  },
  { timestamps: true }
);

const Equipment = mongoose.model("Equipment", equipmentSchema);

export default Equipment;
