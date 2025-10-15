const express = require("express");
const product = require("../models/product.model.js")
const {getProducts, getProduct, createProduct,updateProduct,deleteProduct}=require("../controllers/product.controller.js")
const router = express.Router();

router.get('/', getProducts) //get all products
router.get('/:id', getProduct) //get single product

router.post("/", createProduct) //create a product
router.put("/:id", updateProduct) //edit a product
router.delete("/:id",deleteProduct)//delete a product



module.exports=router

