const mongoose = require("mongoose");

const connectDB= async () => { 
    try {
        await mongoose.connect("mongodb://localhost:27017/mongodbsu15");
        console.log("Mongodb connect successfully!");
    } catch(error){
        console.error("Mongodb connection failed");
    }
}
module.exports=connectDB;