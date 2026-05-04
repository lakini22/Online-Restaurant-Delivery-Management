const mongoose = require("mongoose");

const paymentSchema = mongoose.Schema({
    U_name: {
        type: String,
        required: true,
    },
    payment_type: {
        type: String,
        enum: ["card", "bank"],
        required: true
    },
    card_number: {
        type: String,
        required: function () {
            return this.payment_type === "card";
        }
    },
    card_holder: {
        type: String,
        required: function () {
            return this.payment_type === "card";
        }
    },
    expir_date: {
        type: String,
        required: function () {
            return this.payment_type === "card";
        }
    },
    cvc: {
        type: String,
        required: function () {
            return this.payment_type === "card";
        }
    },
    bank_slip: {
        type: String,
        required: function () {
            return this.payment_type === "bank";
        }
    },
    coupon_code: {
        type: String
    },
    payment_amount: {
        type: Number,  // Field for storing the payment amount
        required: true // Set this to true if the amount is always required
    }
}, {
    timestamps: true
});

const Payment = mongoose.model("Payment", paymentSchema);

module.exports = Payment;
