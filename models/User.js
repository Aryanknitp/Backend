import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  college: String,
  department: String,
  semester: Number,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  resetOtp:String,
  resetOtpExpire:Date,
}, { timestamps: true });

export default mongoose.model("User", userSchema);
