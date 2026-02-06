import express from "express";
import Worker from "../models/Worker.js";
import Attendance from "../models/Attendance.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add worker
router.post("/", protect, async (req, res) => {
  const worker = await Worker.create(req.body);
  res.json(worker);
});

// Get all workers
router.get("/", protect, async (req, res) => {
  const workers = await Worker.find().sort({ createdAt: -1 });
  res.json(workers);
});

// Delete worker
router.delete("/:id", protect, async (req, res) => {
  await Worker.findByIdAndDelete(req.params.id);
  await Attendance.deleteMany({ worker: req.params.id });
  res.json({ message: "Worker deleted" });
});

// Mark attendance
router.post("/attendance", protect, async (req, res) => {
  const { workerId, date } = req.body;

  const exists = await Attendance.findOne({ worker: workerId, date });
  if (exists) return res.json(exists);

  const record = await Attendance.create({
    worker: workerId,
    date,
    present: true,
  });

  res.json(record);
});

// Get attendance by date
router.get("/attendance/:date", protect, async (req, res) => {
  const records = await Attendance.find({ date: req.params.date }).populate("worker");
  res.json(records);
});

export default router;
