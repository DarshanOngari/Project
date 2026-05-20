const express = require('express')
const router = express.Router()
const Cart = require('../models/Cart')

router.post('/add', async (req,res) => {
    const {userId,productId} = req.body;

    if(!userId || !productId) return res.status(400).json({message: "UserId or ProductId Not found"})

    let cart = await Cart.findOne({ userId });
    
    if(!cart){
        cart = new Cart({ userId, items:[]})
    }

    cart.items.push({ productId, quantity: 1 })

    await cart.save();
    
    return res.status(200).json({message: "Product added to Cart"})

})

module.exports = router