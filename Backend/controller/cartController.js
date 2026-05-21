const Cart = require('../models/Cart')

const addToCart = async (req, res) => {
    try {
        const { userId, productId } = req.body

        if (!userId || !productId) {
            return res.status(400).json({ message: "UserId or ProductId Not found" })
        }

        let cart = await Cart.findOne({ userId })

        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            })
        } else {
            const existingItem = cart.items.find((item) => {
                return item.productId.toString() === productId
            })

            if (existingItem) {
                existingItem.quantity += 1
            } else {
                cart.items.push({ productId, quantity: 1 })
            }
        }

        await cart.save()

        return res.status(200).json({ message: "Product added to Cart", cart })
    } catch (error) {
        return res.status(500).json({ message: "Failed to add product to cart", error: error.message })
    }
}

const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.id }).populate("items.productId")

        if (!cart) {
            return res.status(404).json({ message: "Cart record not found" })
        }

        return res.json(cart)
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch cart", error: error.message })
    }
}

const deleteCart = async (req, res) => {
    try {
        const { userId, productId } = req.params
        
        const cart = await Cart.findOne({ userId })

        if(!cart) return res.status(404).json({message: "Cart Not Found"})

        const itemExists = cart.items.some((item)=>{
            return item.productId.toString() === productId
        })

        if(!itemExists) return res.status(404).json({message: "Product Not Found in Cart"})
        
        cart.items = cart.items.filter((item)=>{
            return item.productId.toString() !== productId
        })

        await cart.save()

        return res.status(200).json({message: "Item Removed from Cart"})

    } catch (error) {
        return res.status(500).json({ message: "Failed to remove product from cart", error: error.message })
    }
}
module.exports = {
    addToCart,
    getCart,
    deleteCart
}
