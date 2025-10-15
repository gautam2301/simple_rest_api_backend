const product = require("../models/product.model.js");

const getProducts = async (req, res) => {
  try {
    const Products = await product.find({});
    res.status(200).json(Products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProduct = async (req, res) => {
   try {
    const {id}=req.params
    const Product = await product.findById(id)
    res.status(200).json(Product)
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

const createProduct = async (req, res) => {
   try {
    const Product = await product.create(req.body)
    res.status(200).json(Product)
    
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

const updateProduct = async (req, res) => {
   try {
    const { id } = req.params
    const Product = await product.findByIdAndUpdate(id, req.body)
     
    if (!Product) {
       return  res.status(404).json({message:"product is not found"})
    }
    
    const updatedProduct = await product.findById(id)
    
    res.status(200).json(updatedProduct)

    
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params
    const Product = await product.findByIdAndDelete(id)
    if (!Product) {
      return res.status(404).json({message:"product not found"})
    }
    res.status(200).json({message:"product deleted successfully"})
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}






module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
  
}