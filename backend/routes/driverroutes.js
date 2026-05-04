const express=require("express")


const drivermodel = require("../models/drivermodel");

const router = express.Router();

router.get("/driver",async(req,res)=>{
    const data= await drivermodel.find({})
  
    res.json({success:true,data:data})
})


router.post("/driver_create", async (req, res) => {
    // Set status to false (not available) when creating a new driver
    const data = new drivermodel({
        ...req.body,
        status: false // driver is not available by default
    });
    await data.save();
    res.send({ success: true, message: "Data created successfully" });
});

router.patch("/update_status/:id", async (req, res) => {
    try {
        const driver = await drivermodel.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        if (!driver) {
            return res.status(404).send({ success: false, message: "Driver not found" });
        }
        res.send({ success: true, message: "Status updated successfully", data: driver });
    } catch (err) {
        res.status(500).send({ success: false, message: "Error updating status" });
    }
});



router.put("/driver_update", async (req, res) => {
    const { id, status, ...rest } = req.body; // Extract status separately
    
    try {
        // Fetch the current driver data
        const currentDriver = await drivermodel.findById(id);
        
        if (!currentDriver) {
            return res.status(404).send({ success: false, message: "Driver not found" });
        }

        // Update other fields and only update status if it is explicitly provided
        const updatedData = await drivermodel.updateOne(
            { _id: id },
            {
                ...rest,
                status: status !== undefined ? status : currentDriver.status, // Keep current status if not provided
            }
        );

        res.send({ success: true, message: "Updated successfully", data: updatedData });
    } catch (error) {
        res.status(500).send({ success: false, message: "Error updating driver", error });
    }
});





router.delete("/driver_delete/:id",async(req,res)=>{
const id=req.params.id
const data=await drivermodel.deleteOne({_id:id})
res.send({success:true,message:"deleted successfully",data:data})
})




router.get("/driver_count",async(req,res)=>{
    try{
        const users=await drivermodel.find({});

        return res.status(200).json({
            count:users.length,
            data:users
        })

    }catch(err){
            console.log(err.message);
            res.json({success:true,message:"Order count successfully",data:data})
    }

})

router.get("/driver_order/:id", async (req, res) => {
    const id = req.params.id;

    try {
        const order = await drivermodel.findById(id);

        if (!order) {
            return res.status(404).send({ success: false, message: "User not found" });
        }

        res.send({ success: true, message: "User fetched successfully", data: order });
    } catch (error) {
        console.error(error);
        res.status(500).send({ success: false, message: "Internal Server Error" });
    }
});

// Example route for fetching available drivers
router.get("/available", async (req, res) => {
    try {
        const availableDrivers = await drivermodel.find({ status: 'true' });
        res.send({ success: true, data: availableDrivers });
    } catch (err) {
        res.status(500).send({ success: false, message: "Error fetching drivers", error: err });
    }
});


module.exports = router;

