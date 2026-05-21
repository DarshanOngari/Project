const express = require('express')
const router = express.Router()
const { addToCart, getCart, deleteCart } = require('../controller/cartController')

router.post('/add', addToCart)

router.get('/:id', getCart)

router.delete('/:userId/:productId',deleteCart)

module.exports = router
