const express = require("express");
const itemModel = require("../models/itemmodel");
const upload = require("../middleware/multerConfig"); // Multer configuration for handling image uploads
const path = require("path");

const router = express.Router();

// Serve static files from the 'uploads' directory
router.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Get all items
router.get("/item", async (req, res) => {
    try {
        const items = await itemModel.find({});
        const dataWithImages = items.map(item => ({
            ...item._doc,
            imageUrl: item.image ? `${req.protocol}://${req.get('host')}/uploads/${item.image}` : null
        }));
        res.json({ success: true, data: dataWithImages });
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
    }
});

// Create a new item with optional image upload
router.post("/item_create", upload.single('image'), async (req, res) => {
    try {
        const { item_no, item_name, item_type, price, quantity } = req.body;
        const image = req.file ? req.file.filename : null;

        const newItem = new itemModel({
            item_no,
            item_name,
            item_type,
            price,
            quantity,
            image
        });

        await newItem.save();
        res.send({ success: true, message: "Item created successfully" });
    } catch (error) {
        res.status(500).send({ success: false, message: "Error creating item", error: error.message });
    }
});

// Update an existing item with an optional image upload and discount ID
router.put('/item_update', upload.single('image'), async (req, res) => {
    const { id, discount_id } = req.body;
    const updates = {
        item_name: req.body.item_name,
        item_type: req.body.item_type,
        price: req.body.price,
        quantity: req.body.quantity,
    };

    if (req.file) {
        updates.image = req.file.filename;
    }

    if (discount_id) {
        updates.discount_id = discount_id;
    }

    try {
        const updatedItem = await itemModel.findByIdAndUpdate(id, updates, { new: true });
        if (!updatedItem) {
            return res.status(404).send({ success: false, message: "Item not found" });
        }
        const imageUrl = updatedItem.image ? `${req.protocol}://${req.get('host')}/uploads/${updatedItem.image}` : '';
        res.send({ success: true, message: "Item updated successfully", data: { ...updatedItem._doc, imageUrl } });
    } catch (error) {
        res.status(500).send({ success: false, message: "Error updating item", error: error.message });
    }
});

// Update discount_id of an existing item
router.put('/item_update_discount/:id', async (req, res) => {
    const id = req.params.id;
    const { discount_Name, discount_percentage } = req.body;

    // Validate input
    if (!discount_Name || discount_percentage === undefined) {
        return res.status(400).json({ success: false, message: "Discount Name or Percentage is missing" });
    }
    
    // Ensure discount_percentage is a valid number
    if (typeof discount_percentage !== 'number' || discount_percentage < 0 || discount_percentage > 100) {
        return res.status(400).json({ success: false, message: "Discount percentage must be a number between 0 and 100" });
    }

    try {
        const updatedItem = await itemModel.findByIdAndUpdate(
            id,
            { $set: { discount_Name, discount_percentage } },
            { new: true }
        );

        if (!updatedItem) {
            return res.status(404).json({ success: false, message: "Item not found" });
        }

        const imageUrl = updatedItem.image ? `${req.protocol}://${req.get('host')}/uploads/${updatedItem.image}` : '';
        res.json({ success: true, message: "Discount assigned to item successfully", data: { ...updatedItem._doc, imageUrl } });
    } catch (error) {
        console.error("Error updating discount for item:", error); // Log error for debugging
        res.status(500).json({ success: false, message: "Error updating discount for item", error: error.message });
    }
});


// Delete an item
router.delete("/item_delete/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const data = await itemModel.deleteOne({ _id: id });
        res.send({ success: true, message: "Deleted successfully", data: data });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting item", error: error.message });
    }
});

router.get("/item_count",async(req,res)=>{
    try{
        const users=await itemModel.find({});

        return res.status(200).json({
            count:users.length,
            data:users
        })

    }catch(err){
            console.log(err.message);
            res.json({success:true,message:"Order count successfully",data:data})
    }

})

// Get a single item by ID
router.get("/item_order/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const item = await itemModel.findById(id);
        if (!item) {
            return res.status(404).send({ success: false, message: "Item not found" });
        }

        const imageUrl = item.image ? `${req.protocol}://${req.get('host')}/uploads/${item.image}` : '';
        res.send({ success: true, data: { ...item._doc, imageUrl } });
    } catch (error) {
        res.status(500).send({ success: false, message: "Error fetching item", error: error.message });
    }
});

module.exports = router;
