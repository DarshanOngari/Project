const express = require('express')
const router = express.Router()
const Product = require('../models/Product')
const authMiddleware = require("../middleware/auth")

router.post('/add-product',authMiddleware, async (req, res) => {

    try {
        console.log("Data From Frontend ===> ", req.body)
        const { name, price, des, image, category } = req.body;
        console.log(name, price, des, image, category)

        const result = await Product.create({
            name: name,
            description: des,
            price: price,
            image: image,
            category: category
        })
        console.log("Result", result)

        res.status(201).send({
            message: "Product is Added Successfully",
            product: result,
        })
    }
    catch (error) {
        console.log("Error Adding Product")
        res.status(500).send({ message: "Failed to add Product", error: error.message })
    }
})

router.get('/products', async (req, res) => {
    const product = await Product.find().populate("category")
    res.json(product)
})

router.put('/edit-product/:id',authMiddleware, async (req, res) => {
    try {
        const { name, price, des, image, category } = req.body;
        const result = await Product.findByIdAndUpdate(req.params.id, {
            name: name,
            description: des,
            price: price,
            image: image,
            category: category
        },
            { new: true }
        ).populate("category")
        res.status(200).send({
            message: "Product Updated Successfully",
            product: result,
        })
    } catch (error) {
        res.status(500).send({ message: "Failed to update Product", error: error.message })
    }
})

router.delete('/delete-product/:id', authMiddleware,async (req,res)=>{
    try{
        const deleted = await Product.findByIdAndDelete(req.params.id);
        
        if(!deleted){
            return res.status(404).json({message: "Product not found"})
        }

        res.status(200).json({
            message: "Product Deleted Sucessfully",
            product:deleted
        })

    }catch(err){
        res.status(500).json({
            message: "Failed to delete product",
            error:err.message
        })
    }
})

module.exports = router