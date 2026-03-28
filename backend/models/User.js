const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  email: { type: String, unique: true },
  password: String,
  profileInfo: String,
  role: { type: String, default: "user" } // admin support
});

module.exports = mongoose.model("User", userSchema);