import mongoose from "mongoose";

const workerSchema = new mongoose.Schema({
  name: { type: String, required: true, match: [/^[A-Za-z\s]+$/] },
  role: { type: String, required: true },
  dailyWage: { type: Number, required: true, min: 1 }
});

export default mongoose.model("Worker", workerSchema);
