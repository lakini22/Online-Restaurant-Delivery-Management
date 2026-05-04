const mongoose = require("mongoose");

const stockSchema = mongoose.Schema({
    name: String,
    quantity: Number,
    stocktype: String,
    unitPrice: Number,
    manufacturedDate: String,
    expiryDate: String,
    emailSent: { 
        type: Boolean,
        default: false,
    },
});

const stockModel = mongoose.model("stock", stockSchema);
module.exports = stockModel;
