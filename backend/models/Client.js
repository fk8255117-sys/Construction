import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    match: [/^[A-Za-z\s]+$/, "Name must contain only letters"]
  },
  contactNo: {
    type: String,
    required: true,
    unique: true,
    match: [/^[0-9]{10}$/, "Phone must be 10 digits"]
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/\S+@\S+\.\S+/, "Invalid email"]
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Client", clientSchema);
