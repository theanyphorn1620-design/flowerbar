const Product=require("../models/Product");
// Create method POST product
exports.createProduct = async (req, res) => {
    try {
    const addproduct = new Product (req.body);
    await addproduct.save();
    res.status(201).json( addproduct);

    }catch (error) 
    {
    res.status(400).json( { message: error. message }) ;
    }
};
//create function get all products by using method Get

exports.getAllProducts=async(req,res)=>{
    try {
        const listProduct = await Product.find();
        res.status(201).json(listProduct);
        
    } catch (error) {
        res.status(400).json({message: error.message});
        
    }
};
//create function getproductByid

exports.getProductById=async(req,res)=>{
    try {
        const findProduct=await Product.findById(req.params.id);

        if(!findProduct){

            res.status(404).json({message: error.message});
        }
        res.status(201).json(findProduct);
    } catch (error) {
        res.status(400).json({message: error.message});
        
    }
};

// create function get productbyName => using method Get
exports.getProductbyName=async(req,res)=>{
    try {
        
        const name=req.params.name;
        const product=await Product.find({
            productname:{$regex: name, $options:"i"}
        });
         //validation if productName not found
        if(product.length==0){
            res.status(404).json({message: "Product not found!"});
        }

        res.status(200).json(product);
       
    } catch (error) {
        res.status(400).json({message: error.message});
    }
}