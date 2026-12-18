const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  village: { type: String, default: "पहाड़पुर" },
  city: { type: String, default: "मोतिहारी" },
  state: { type: String, default: "बिहार" }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

module.exports = User;