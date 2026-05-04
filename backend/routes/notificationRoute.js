const express = require('express');
const router = express.Router();
const notificationModel = require("../models/notificationModel");

// Fetch all notifications
router.get('/notifications', async (req, res) => {
  try {
    const notifications = await notificationModel.find();
    res.json({ success: true, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT route to update the notification status
router.put('/notifications/:id', async (req, res) => {
  const { status } = req.body;
  try {
    const notification = await notificationModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (notification) {
      res.json({ success: true, message: 'Status updated successfully' });
    } else {
      res.status(404).json({ success: false, message: 'Notification not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


module.exports = router;
