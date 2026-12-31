const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  gig: { type: mongoose.Schema.Types.ObjectId, ref: "Gig", required: true },
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  finalPrice: { type: Number, required: true, min: 1 },
  notes: { type: String },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' }
}, 
{
  timestamps: true 
})

module.exports = mongoose.model("Order", orderSchema);