const express = require("express");
const PORT=3000;
const app = express();
const connectDB = require("./config/db")
const Product= require("./models/Product");
// const insertProduct =require("./data/insertdata")
const productRoute=require("./routes/productRoute");


app.use(express.json());

//call connection mongodb
connectDB();
Product();
// insertProduct();
app.use("/api",productRoute);

// Startup Server Modejs on Web Broswer
app.listen(PORT,()=>{
    console.log(`Server is running with:http://localhost:${PORT}`);
});