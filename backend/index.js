const express=require("express")
const cors=require("cors")
const path = require('path');
const mongoose=require("mongoose")
const itemRoutes = require("./routes/itemroutes");
const MarketingDiscountRoutes = require("./routes/DiscuntRoutes");
const PaymentRoutes = require("./routes/paymentroutes");
const suporderRoutes = require("./routes/supplierorderroutes");
const supplierRoutes = require("./routes/supplierroutes");
const stockRoutes = require("./routes/StockRoutes");
const orderRoutes = require("./routes/orderroutes");
const driverRoutes = require("./routes/driverroutes");
const notificationRoutes = require("./routes/notificationRoute");
const GPTRouter = require("./routes/gpt_route");


const app=express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use("/items", itemRoutes);
app.use("/discounts", MarketingDiscountRoutes);
app.use("/payments", PaymentRoutes);
app.use("/suporder", suporderRoutes);
app.use("/supplier", supplierRoutes);
app.use("/stock", stockRoutes);
app.use("/order", orderRoutes);
app.use("/driver", driverRoutes);
app.use("/notification", notificationRoutes);
app.use("/api",GPTRouter);


const PORT=process.env.PORT||8020


mongoose.connect("mongodb+srv://kandy:kandy123@kandy.zph9r.mongodb.net/?retryWrites=true&w=majority&appName=kandy")
.then(()=>{
  
    console.log(`port number => ${PORT}`)
    app.listen(PORT,()=>console.log("server connection successful"))
}).catch((err)=>{
    console.log(err)
})

