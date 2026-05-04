const mongoose = require('mongoose');
const stockNotificationSchema = new mongoose.Schema({
  stockName: String,
  quantity: Number,
  message: String,
  status: {
    type: String,
    enum: ['unread', 'read'],
    default: 'unread'
  }
});

const stockNotifyModel=mongoose.model("stockNotify",stockNotificationSchema)
module.exports = stockNotifyModel;