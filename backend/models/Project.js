import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  clientName: { type: String, required: true },
  budget: { type: Number, required: true, min: 1 },
  status: { type: String, enum: ["Planning", "Running", "Completed"], default: "Planning" }
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
