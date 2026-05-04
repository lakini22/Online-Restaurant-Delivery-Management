const express = require("express");
const stockModel = require("../models/stockModel");
const notificationModel = require("../models/notificationModel");
const router = express.Router();
const nodemailer = require("nodemailer");
const cron = require("node-cron");

// create new stock
router.post("/createstock", async (req, res) => {
  const data = new stockModel(req.body);
  await data.save();
  res.send({ success: true, message: "Stock added" });
});

// get all stocks
router.get("/getstock", async (req, res) => {
  const data = await stockModel.find({});
  res.json({ success: true, message: "", data: data });
});

// update stock and reset emailSent flag
router.patch("/updatestock", async (req, res) => {
  const { id, ...rest } = req.body;

  // Reset the emailSent flag when stock is updated
  const data = await stockModel.updateOne(
    { _id: id },
    { ...rest, emailSent: false }
  );
  res.json({ success: true, message: "Stock updated successfully", data: data });
});

// delete stock
router.delete("/deletestock/:id", async (req, res) => {
  const id = req.params.id;
  const data = await stockModel.deleteOne({ _id: id });
  res.json({ success: true, message: "Stock deleted" });
});

// request stock
router.post("/requeststock", async (req, res) => {
  try {
    const { stockName, quantity, message } = req.body;
    const data = new notificationModel({
      stockName,
      quantity,
      message,
    });
    await data.save();

    // Find the relevant stock from the stock model
    const stock = await stockModel.findOne({ name: stockName });
    
    // Send notification email when stock is requested
    if (stock) {
      sendNotification({
        name: stockName + " have been requested about " + quantity + " as it's quantity", 
        quantity: stock.quantity 
      });
    }

    res.send({ success: true, message: "Stock requested successfully" });
  } catch (error) {
    console.error("Error saving request:", error);
    res.status(500).send({ success: false, message: "Error requesting stock" });
  }
});

// get single stock
router.get("/singlestock/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const stock = await stockModel.findById(id);
    if (!stock) {
      return res.status(404).send({ success: false, message: "Stock not found" });
    }
    res.send({ success: true, message: "Stock fetched successfully", data: stock });
  } catch (error) {
    console.error(error);
    res.status(500).send({ success: false, message: "Internal Server Error" });
  }
});

// get total stock count
router.get("/stockcount", async (req, res) => {
  try {
    const stocks = await stockModel.find({});
    return res.status(200).json({
      count: stocks.length,
      data: stocks,
    });
  } catch (err) {
    console.log(err.message);
    res.json({ success: true, message: "Stock has been counted successfully", data: err });
  }
});

// Function to check stock levels and send notification if not already sent
const checkStockLevels = async () => {
  console.log("Checking stock levels...");

  // Find low stock items that haven't had notifications sent
  const lowStockItems = await stockModel.find({ quantity: { $lt: 10 }, emailSent: false });
  console.log("Low stock items:", lowStockItems);
  lowStockItems.forEach(async (item) => {
    sendNotification(item);

    // Mark the item as notified
    await stockModel.findByIdAndUpdate(item._id, { emailSent: true });

    // Store notification in the notificationModel
    const notificationData = new notificationModel({
      stockName: item.name,
      quantity: item.quantity,
      message: `The stock for ${item.name} is low. Current quantity: ${item.quantity}`
    });

    try {
      await notificationData.save();
      console.log(`Notification stored for ${item.name}`);
    } catch (error) {
      console.error(`Error storing notification for ${item.name}:`, error);
    }
  });
};

// Function to send notification
const sendNotification = (item) => {
  const useremail = "sakuu831@gmail.com";
  const pass = "hdzk azqp cnjn ixsp ";

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: useremail,
      pass: pass,
    },
  });


  const mailOptions = {
    from: useremail,
    to: "nipunisakuu@gmail.com",
    subject: "Low Stock Alert",
    html: `
      <!DOCTYPE html>
      <html>
        <body>
          <p>The stock for ${item.name} is low. Current quantity: ${item.quantity}</p>
        </body>
      </html>
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.log(error);
    }
    console.log("Email sent: " + info.response);
  });
};

// Schedule the task to run - test phase every 1 minute
cron.schedule("* * * * *", () => {
  console.log("Checking stock levels...");
  checkStockLevels();
});

module.exports = router;
