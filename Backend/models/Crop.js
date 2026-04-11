const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({
  name: String,
  soil: String,
  fertilizer: String,
  status: String
});

module.exports = mongoose.model("Crop", cropSchema);