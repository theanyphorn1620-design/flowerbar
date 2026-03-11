const mongoose = require( "mongoose");
// Create schemaProduct
const schemaProduct = new mongoose. Schema({
productname: { type: String, required: true },
qty: { type: Number, required: true },
price: { type: Number, required: true },
amount: { type: Number, default:function(){
    this.amount=this.qty*this.price;
} },
description: { type: String },
status: { type: Boolean, default: true },
created_date: { type: Date, default: Date.now },
}) ;
// Auto Calculator amount= qty * price
schemaProduct.pre( "save", function (next) {
// ≠
}) ;
// create collection or table in mongodb
module.exports = mongoose.model("tblproduct", schemaProduct);