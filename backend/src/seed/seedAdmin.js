import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../models/User.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedAdmin = async () => {
  await connectDB();

  const email = "mubi.channa@gmail.com";
  const passwordHash = await bcrypt.hash("cvwkxambb", 10);

  await User.findOneAndUpdate(
    { email },
    {
      $set: {
        name: "Mubi",
        email,
        password: passwordHash,
        role: "admin"
      }
    },
    { upsert: true, new: true }
  );

  console.log("Admin ready: mubi.channa@gmail.com / cvwkxambb");
  await mongoose.connection.close();
};

seedAdmin();
