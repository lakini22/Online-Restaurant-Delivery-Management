const express = require("express");
const customermodel = require("../models/paymentmodel");
const router = express.Router();
const upload = require("../middleware/multerConfig"); // Import multer configuration
const path = require("path");

// Fetch all payments
router.get("/_payment", async (req, res) => {
    try {
        const data = await customermodel.find({});
        
        // Map through payments and generate full URL for bank slips if available
        const result = data.map(payment => ({
            ...payment._doc,
            bank_slip_url: payment.bank_slip ? `${req.protocol}://${req.get('host')}/${payment.bank_slip}` : null
        }));
        
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching payments" });
    }
});


// Get payment details by user name
router.get("/user/:username", async (req, res) => {
    try {
        const { username } = req.params;
        const payment = await customermodel.findOne({ U_name: username });

        if (payment) {
            res.json({ success: true, data: payment });
        } else {
            res.status(404).json({ success: false, message: "Payment details not found" });
        }
    } catch (error) {
        console
    }
});

// Create payment (card or bank)
router.post("/create_payment", upload.single('bank_slip'), async (req, res) => {
    try {
        const { U_name, payment_type, card_number, card_holder, expir_date, cvc, coupon_code, payment_amount } = req.body;
        const bank_slip = req.file ? req.file.path : null; // Save the file path if the file exists

        // Create a payment object with the relevant data
        const paymentData = {
            U_name,
            payment_type,
            card_number,
            card_holder,
            expir_date,
            cvc,
            coupon_code,
            bank_slip,
            payment_amount  // Include payment amount
        };

        // Save the new payment to the database
        const newPayment = new customermodel(paymentData);
        await newPayment.save();
        res.status(201).json({ success: true, message: "Payment created successfully", data: newPayment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error creating payment" });
    }
});

// Update payment
router.put("/update_payment", async (req, res) => {
    try {
        const { id, ...rest } = req.body;
        const data = await customermodel.updateOne({ _id: id }, rest);
        res.send({ success: true, message: "Payment updated successfully", data: data });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error updating payment" });
    }
});

// Delete payment
router.delete("/delete_payment/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const data = await customermodel.deleteOne({ _id: id });
        res.send({ success: true, message: "Payment deleted successfully", data: data });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting payment" });
    }
});

// Count payments
router.get("/count_payment", async (req, res) => {
    try {
        const payments = await customermodel.find({});
        return res.status(200).json({
            count: payments.length,
            data: payments
        });
    } catch (err) {
        console.log(err.message);
        res.status(500).send({ success: false, message: "Order count error" });
    }
});

// Get payment by ID
router.get("/order_payment/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const payment = await customermodel.findById(id);
        if (!payment) {
            return res.status(404).send({ success: false, message: "Payment not found" });
        }
        res.send({ success: true, message: "Payment fetched successfully", data: payment });
    } catch (error) {
        console.error(error);
        res.status(500).send({ success: false, message: "Internal Server Error" });
    }
});



module.exports = router;
