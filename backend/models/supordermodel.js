const mongoose=require("mongoose")
const suporderschema=mongoose.Schema({
    name:String,
    product:String,
    quantity:Number,
    date:String,
})
const supodermodel=mongoose.model("suporder",suporderschema)
module.exports = supodermodel;