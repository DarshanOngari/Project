const express = require('express')
const router = express.Router()
const Product = require('../models/Product')

router.post('/add-product', async (req, res) => {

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

router.get('/add-product', async (req, res) => {
    const product = await Product.find().populate("category")
    res.json(product)
})

router.put('/edit-product/:id', async (req, res) => {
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

module.exports = router