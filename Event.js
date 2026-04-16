const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  price: Number,
  image: String,
  category: String,
  date: String
});

module.exports = mongoose.model("Event", eventSchema);