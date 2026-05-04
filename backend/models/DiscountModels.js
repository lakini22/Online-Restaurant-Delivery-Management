const mongoose = require("mongoose");

const discountSchema = mongoose.Schema({
    offer_id: {
        type: String,
        required: true,
    },
    item: {
        type: String,
        required: true,
    },
    prize: {
        type: Number,
        required: true,
    },
    dis: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    quantity: { 
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

const Discount = mongoose.model("Discount", discountSchema);
module.exports= Discount;
