const express = require("express");
const ordermodel = require("../models/ordermodel");

const router = express.Router();

// Fetch all orders with populated driver details
router.get("/order", async (req, res) => {
    try {
        const orders = await ordermodel.find().populate('driver'); // Populate driver details
        res.send({ success: true, data: orders });
    } catch (err) {
        res.status(500).send({ success: false, message: "Error fetching orders", error: err });
    }
});

router.post("/order_create", async (req, res) => {
    try {
        const data = new ordermodel(req.body);
        await data.save();
        res.send({ success: true, message: "Data created successfully" });
    } catch (err) {
        res.status(500).send({ success: false, message: "Error creating data", error: err });
    }
});

router.put("/order_update", async (req, res) => {
    const { id, ...rest } = req.body;
    try {
        const data = await ordermodel.updateOne({ _id: id }, rest);
        res.send({ success: true, message: "Updated successfully", data: data });
    } catch (err) {
        res.status(500).send({ success: false, message: "Error updating data", error: err });
    }
});

router.delete("/order_delete/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const data = await ordermodel.deleteOne({ _id: id });
        res.send({ success: true, message: "Deleted successfully", data: data });
    } catch (err) {
        res.status(500).send({ success: false, message: "Error deleting data", error: err });
    }
});

router.get("/order_count", async (req, res) => {
    try {
        const orders = await ordermodel.find({});
        res.status(200).json({
            count: orders.length,
            data: orders
        });
    } catch (err) {
        console.log(err.message);
        res.status(500).send({ success: false, message: "Error fetching order count", error: err });
    }
});

router.get("/order_order/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const order = await ordermodel.findById(id).populate('driver'); // Populate driver details
        if (!order) {
            return res.status(404).send({ success: false, message: "Order not found" });
        }
        res.send({ success: true, message: "Order fetched successfully", data: order });
    } catch (error) {
        console.error(error);
        res.status(500).send({ success: false, message: "Internal Server Error" });
    }
});

// Order model update status route
router.put("/order_update_status", async (req, res) => {
    const { id, status } = req.body;

    try {
        const updatedOrder = await ordermodel.findByIdAndUpdate(
            id,
            { status: status },
            { new: true }
        );
        res.send({ success: true, message: "Order status updated successfully", data: updatedOrder });
    } catch (error) {
        console.error(error);
        res.status(500).send({ success: false, message: "Error updating order status", error });
    }
});

// Fetch orders by driver ID
router.get('/orders_by_driver/:driverId', async (req, res) => {
    try {
      const { driverId } = req.params;
  
      // Find all orders that match the driver ID and populate the driver field
      const orders = await ordermodel.find({ driver: driverId })
        .populate('driver', 'driver_name driver_id contact_no license_no'); // Only populate specific fields
  
      if (orders.length > 0) {
        return res.status(200).json({ success: true, orders });
      } else {
        return res.status(404).json({ success: false, message: 'No orders found for this driver' });
      }
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Error fetching orders', error });
    }
  });


module.exports = router;
