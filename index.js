const express = require("express");
const mongoose = require("mongoose");
const product = require("./models/product.model.js")
const productRoute=require("./routes/product.route.js")
const app = express();

//middleware
app.use(express.json()) //for posting in json format
app.use(express.urlencoded({ extended: true })) // for posting in form data format

//routes
app.use("/api/products", productRoute);

app.get('/', (req, res) => {
  res.send("hello from node api updated");
});

//getting the products list from db
// app.get('/api/products', async(req, res) => {
//   try {
//     const Products = await product.find({})
//     res.status(200).json(Products)
    
//   } catch (error) {
//     res.status(500).json({message:error.message})
//   }
// })

//getting a single product
// app.get('/api/product/:id', async(req, res) => {
//   try {
//     const {id}=req.params
//     const Product = await product.findById(id)
//     res.status(200).json(Product)
//   } catch (error) {
//     res.status(500).json({message:error.message})
//   }
// })

//update a single product
// app.put('/api/product/:id', async (req, res) => {
//   try {
//     const { id } = req.params
//     const Product = await product.findByIdAndUpdate(id, req.body)
     
//     if (!Product) {
//        return  res.status(404).json({message:"product is not found"})
//     }
    
//     const updatedProduct = await product.findById(id)
    
//     res.status(200).json(updatedProduct)

    
//   } catch (error) {
//     res.status(500).json({message:error.message})
//   }
// }
// )

//delete a product
// app.delete('/api/product/:id', async (req, res) => {
//   try {
//     const { id } = req.params
//     const Product = await product.findByIdAndDelete(id)
//     if (!Product) {
//       return res.status(404).json({message:"product not found"})
//     }
//     res.status(200).json({message:"product deleted successfully"})
//   } catch (error) {
//     res.status(500).json({message:error.message})
//   }
// })


// app.post('/api/products', async(req, res) => {
//   try {
//     const Product = await product.create(req.body)
//     res.status(200).json(Product)
    
//   } catch (error) {
//     res.status(500).json({message:error.message})
//   }
// })




mongoose
  .connect(
    "mongodb+srv://himanshuhazarika705_db_user:hn8VJjV4ckgKZabj@backenddb.b9sluac.mongodb.net/RestApi?retryWrites=true&w=majority&appName=BackendDb"
  )
  .then(() => {
      console.log("connected to database");
      app.listen(3000, () => {
  console.log("server is running on port 3000");
});
  })
  .catch(() => {
    console.log("connection failed");
  });
