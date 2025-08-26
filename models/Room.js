import mongoose, { model, Schema } from "mongoose";

const roomSchema = new Schema(
  {
    roomNumber: { type: String, required: true, unique: true },
    type: { type: String, enum: ["single", "double", "suite"], required: true },
    price: { type: Number, required: true, min: 0 },
    capacity: { type: Number, default: 1, min: 1 },
    amenities: [{ type: String }],
    status: {
      type: String,
      enum: ["available", "unavailable"],
      default: "available",
    },
    description: { type: String },
  },
  { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);
export default Room
