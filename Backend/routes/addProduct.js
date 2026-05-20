const express = require('express')
const router = express.Router()
const Product = require('../models/Product')
const authMiddleware = require("../middleware/auth")

/**
 * @swagger
 * /api/add-product:
 *   post:
 *     summary: Add a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Product added successfully
 *       401:
 *         description: Missing or invalid token
 *       500:
 *         description: Failed to add product
 */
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

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
router.get('/products', async (req, res) => {
    const product = await Product.find().populate("category")
    res.json(product)
})

router.get('/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate("category")

        if (!product) {
            return res.status(404).json({ message: "Product not found" })
        }

        res.json(product)
    } catch (error) {
        res.status(500).json({ message: "Failed to get product", error: error.message })
    }
})

/**
 * @swagger
 * /api/edit-product/{id}:
 *   put:
 *     summary: Update a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       401:
 *         description: Missing or invalid token
 *       500:
 *         description: Failed to update product
 */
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

/**
 * @swagger
 * /api/delete-product/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       401:
 *         description: Missing or invalid token
 *       404:
 *         description: Product not found
 *       500:
 *         description: Failed to delete product
 */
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
