const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.post("/products", async(req,res)=>{
 try{

  const product = new Product(req.body);

  await product.save();

  res.status(201).json(product);

 }catch(error){

  res.status(500).json({message:error.message});

 }
});

router.get("/products", async (req, res) => {
  try {

    const products = await Product.find();

    res.status(200).json(products);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
});

router.get("/products/search", async (req, res) => {
  try {

    const name = req.query.name;

    const products = await Product.find({
      productName: { $regex: name, $options: "i" }
    });

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.get("/products/category", async (req, res) => {
  try {

    const cat = req.query.cat;

    const products = await Product.find({ category: cat });

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/products/:id", async (req, res) => {
  try {

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


router.delete("/products/:id", async (req, res) => {
  try {

    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;