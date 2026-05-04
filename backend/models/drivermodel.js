const mongoose = require("mongoose");

const DriverSchema = mongoose.Schema({
    driver_name: String,
    driver_id: String,
    contact_no: String,
    license_no: String,
    age: String,
    status: { 
        type: Boolean, 
        default: true // true for available, false for not available
    }
}, {
    timestamps: true
});

const DriverModel = mongoose.model("Drivers", DriverSchema);
module.exports = DriverModel;
