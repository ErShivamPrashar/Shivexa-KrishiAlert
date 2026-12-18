const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  village: { type: String, default: null },
  city: { type: String, default: null },
  state: { type: String, default: null }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

module.exports = User;