const express = require("express");
const discountmodel = require("../models/DiscountModels");
const upload = require("../middleware/multerConfig"); // Import multer configuration
const router = express.Router();
const path = require("path");

// Fetch all discounts
router.get("/discounts", async (req, res) => {
    try {
      const discounts = await discountmodel.find({});
      res.json({ success: true, data: discounts });
    } catch (error) {
      res.status(500).json({ success: false, message: "Error fetching discounts", error: error.message });
    }
  });
  

// Get all discounts
router.get("/discount_read", async (req, res) => {
    try {
        const data = await discountmodel.find({});
        
        // Map image paths to full URLs
        const formattedData = data.map(discount => ({
            ...discount._doc,
            image: discount.image ? `${req.protocol}://${req.get('host')}/${discount.image}` : null
        }));

        res.json({ success: true, data: formattedData });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching discounts" });
    }
});

// Create discount (with image upload and quantity)
router.post("/create_discount", upload.single('image'), async (req, res) => {
    try {
        const { offer_id, item, prize, dis, category, quantity } = req.body; // Add quantity here
        const image = req.file ? req.file.path : null; // Save the file path if file exists

        const discountData = {
            offer_id,
            item,
            prize,
            dis,
            category,
            quantity, // Include quantity
            image, // Include image
        };

        const newDiscount = new discountmodel(discountData);
        await newDiscount.save();
        res.status(201).json({ success: true, message: "Discount added successfully", data: newDiscount });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error creating discount" });
    }
});

// Update discount (with image upload and quantity)
router.put("/update_discount/:id", upload.single('image'), async (req, res) => {
    try {
        const { id } = req.params;
        const { offer_id, item, prize, dis, category, quantity } = req.body; // Add quantity here
        const image = req.file ? req.file.path : null;

        // Fetch the current discount
        const currentDiscount = await discountmodel.findById(id);
        if (!currentDiscount) {
            return res.status(404).json({ success: false, message: "Discount not found" });
        }

        // If a new image is uploaded, use it. Otherwise, keep the existing image.
        const updatedData = {
            offer_id,
            item,
            prize,
            dis,
            category,
            quantity, // Include quantity
            image: image || currentDiscount.image // Use new image or keep the old one
        };

        const updatedDiscount = await discountmodel.findByIdAndUpdate(id, updatedData, { new: true });
        res.status(200).json({ success: true, message: "Discount updated successfully", data: updatedDiscount });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error updating discount" });
    }
});

// Delete discount
router.delete("/delete_discount/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const data = await discountmodel.deleteOne({ _id: id });
        res.send({ success: true, message: "Discount deleted successfully", data: data });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting discount" });
    }
});

// Get discount by ID
router.get("/discount/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const discount = await discountmodel.findById(id);
        if (!discount) {
            return res.status(404).send({ success: false, message: "Discount not found" });
        }
        res.send({ success: true, message: "Discount fetched successfully", data: discount });
    } catch (error) {
        console.error(error);
        res.status(500).send({ success: false, message: "Internal Server Error" });
    }
});

// Get count of discounts
router.get("/count_discount", async (req, res) => {
    try {
        const discounts = await discountmodel.find({});
        res.status(200).json({
            count: discounts.length,
            data: discounts
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ success: false, message: "Error getting discount count" });
    }
});

module.exports = router;
