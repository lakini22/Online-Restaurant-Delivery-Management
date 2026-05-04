const mongoose = require("mongoose");

const orderSchema = mongoose.Schema({
    order_id: String,
    address: String,
    total: String,
    contact_no: String,
    date: String,
    driver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Drivers', // Reference to the Drivers collection
        default: null // Default to null if no driver is assigned
    },
    status: {
        type: String,
        enum: ['not complete', 'complete'], // Ensure status is either 'not complete' or 'complete'
        default: 'not complete' // Default status
    }
}, {
    timestamps: true
});

const orderModel = mongoose.model("Orders", orderSchema);
module.exports = orderModel;
