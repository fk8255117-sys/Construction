import mongoose from "mongoose";

const materialSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  quantity: { type: Number, required: true, min: 0 },
  unit: { type: String, required: true },
  pricePerUnit: { type: Number, required: true, min: 0 }
});

export default mongoose.model("Material", materialSchema);
