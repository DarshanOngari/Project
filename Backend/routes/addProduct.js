const express = require('express')
const router = express.Router()
const Product = require('../models/Product')

router.post('/add-product', async (req, res) => {

    try {
        console.log("Data From Frontend ===> ", req.body)
        const { name, price, des,image } = req.body;
        console.log(name, price, des, image)

        const result = await Product.create({
            name: name,
            description: des,
            price: price,
            image: image
        })
        console.log("Result",result)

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

router.get('/add-product', async (req,res)=>{
    const product =  await Product.find()
    res.json(product)
})

module.exports = router