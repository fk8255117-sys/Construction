import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const hashedPassword = await bcrypt.hash("123456", 10);

await Admin.create({
  name: "Super Admin",
  email: "admin@construction.com",
  password: hashedPassword,
});

console.log("Admin created");
process.exit();
