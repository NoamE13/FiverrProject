const mongoose = require("mongoose");

const gigSchema = new mongoose.Schema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    category: {type: String, required: true, enum: ['Graphics & Design', 'Digital Marketing', 'Writing & Translation', 'Video & Animation', 'Music & Audio', 'Programming & Tech', 'Business', 'Lifestyle']},
    estimatedPrice: {type: Number, required: true, min: 1},
    deliveryDays: {type: Number, required: true, min: 1},
    image: {type: String},
    seller:{type: mongoose.Schema.Types.ObjectId, ref: "Seller", required: true},
}, { timestamps: true })

module.exports = mongoose.model("Gig", gigSchema);