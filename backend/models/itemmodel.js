const mongoose = require("mongoose");

const itemSchema = mongoose.Schema(
  {
    item_name: String,
    item_type: {
      type: String,
      enum: ["Burgers", "Beverages", "Rice"],
    },
    price: String,
    quantity: String,
    image: String,
    discount_Name: String,
    discount_percentage:Number
  },
  {
    timestamps: true,
  }
);

const itemModel = mongoose.model("Items", itemSchema);
module.exports = itemModel;
