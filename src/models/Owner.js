import mongoose from "mongoose";
const { Schema } = mongoose;

const ownerSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export const Owner = mongoose.model('Model', ownerSchema);
