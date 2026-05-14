const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  meals: String,
  price: Number,
  description: String,
  isPopular: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Package", packageSchema);