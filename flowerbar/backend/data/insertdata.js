const mongoose = require("mongoose");

const connectDB = require("../config/db");
const Product = require("../models/Product");

connectDB();
async function insertMultipleProduct() {

    try{
        const listProduct=[
            {
                
                productname: "Medicube Serum",
                qty:300,
                price:12,
                description:"From Korea Medicube"
            },
            {
                productname:"Medicube Suncream",
                qty:20,
                price:12.5,
                description:"SPF 50+"
            },
            {
                productname:"Annua Foam",
                qty:23,
                price:9,
                description:"use for sensitive skin"

            },
            {
                productname:"Skin1004 Clay Stick",
                qty:20,
                price:7,
                description:"Use 3 times a week only"
            }
        ];
        const result = await Product.insertMany(listProduct);
        console.log("Product successfully inserted", result)
    }catch(error){
        console.error("Error Product insertion!",error.message);
    }
}

module.exports=insertMultipleProduct;
   