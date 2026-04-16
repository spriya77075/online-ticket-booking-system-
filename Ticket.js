const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
userId:String,
seats:[String],
total:Number
});

module.exports = mongoose.model("Ticket",ticketSchema);