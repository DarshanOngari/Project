import axios from 'axios'
import React, { useEffect, useState } from 'react'


const shippingOptions = [
  { id: 'standard', label: 'Standard Delivery', price: 4.99 },
  { id: 'express', label: 'Express Delivery', price: 12.99 },
  { id: 'free', label: 'Free Shipping (Orders over $300)', price: 0 },
]

const Cart = () => {

  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedShippingId, setSelectedShippingId] = useState('standard')
  const user = JSON.parse(localStorage.getItem("user"))
  const userId = user.userId
  const fetchcart = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/cart/${userId}`)
      setCart(res.data)
    }
    catch (error) {
      alert("Error Fetching Cart")
      console.log("Error: ", error)
    } finally {
      setLoading(false)
    }

  }


  useEffect(() => {
    fetchcart()
  }, [])

  if (loading) {
    return <h1>Loading cart...</h1>
  }
  console.log(cart)
  if (!cart || !cart.items || cart.items.length === 0) {
    return <h1>Your cart is empty</h1>
  }

  const subtotal = cart.items.reduce((total, cartItem) => {
    return total + cartItem.productId.price * cartItem.quantity
  }, 0)
  const selectedShipping = shippingOptions.find((option) => option.id === selectedShippingId) || shippingOptions[0]
  const shipping = selectedShipping.id === 'free' && subtotal < 300 ? shippingOptions[0].price : selectedShipping.price
  const tax = subtotal * 0.1
  const discount = 0
  const orderTotal = subtotal + shipping + tax - discount

  const deleteItem = async (productId) => {
    try{
          await axios.delete(`http://localhost:3000/api/cart/${userId}/${productId}`)
          alert("Item Deleted Successfully")
          await fetchcart()
    }catch(error){
      alert("Error in Deleting Item")
      console.log("Error: ",error)
    }
  }

  return (
    <>
      <section className="cart-page">
        <div className="cart-shell">
          <div className="cart-grid">

            <div className="cart-items-panel">
              <div className="cart-table-head" aria-hidden="true">
                <div>Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div>Total</div>
              </div>
              {
                cart.items.map((cartItem) => (
                  <article key={cartItem._id} className="cart-item-card">
                    <div className="cart-product">
                      <div className="cart-product-image-wrap">
                        <img className="cart-product-image" src={cartItem.productId.image} alt={cartItem.productId.name} />
                      </div>

                      <div className="cart-product-copy">
                        <h2 className="cart-product-title">{cartItem.productId.name}</h2>
                        <button type="button" className="cart-remove-button" onClick={()=>{deleteItem(cartItem.productId._id)}}>
                          <span aria-hidden="true">🗑</span>
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="cart-price">${cartItem.productId.price}</div>
                    <div className="cart-quantity">
                      <span className="quantity-pill">{cartItem.quantity}</span>
                    </div>
                    <div className="cart-total">${(cartItem.productId.price * cartItem.quantity).toFixed(2)}</div>
                  </article>
                ))
              }
            </div>
            <aside className="order-summary-card">
              <h2 className="summary-title">Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="summary-row summary-shipping-row">
                <span>Shipping</span>
                <div className="shipping-options" role="group" aria-label="Shipping options">
                  {shippingOptions.map((option) => (
                    <label key={option.id} className="shipping-option">
                      <input
                        type="radio"
                        name="shipping"
                        checked={selectedShippingId === option.id}
                        disabled={option.id === 'free' && subtotal < 300}
                        onChange={() => setSelectedShippingId(option.id)}
                      />
                      <span className="shipping-option-ui" aria-hidden="true" />
                      <span className="shipping-option-text">
                        {option.label}
                        {option.price ? ` - $${option.price.toFixed(2)}` : ''}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="summary-row">
                <span>Delivery Charges</span>
                <strong>${shipping.toFixed(2)}</strong>
              </div>

              <div className="summary-row">
                <span>Tax</span>
                <strong>${tax.toFixed(2)}</strong>
              </div>

              <div className="summary-row discount-row">
                <span>Discount</span>
                <strong>- ${discount.toFixed(2)}</strong>
              </div>

              <div className="summary-total-card">
                <span>Total</span>
                <strong>${orderTotal.toFixed(2)}</strong>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

export default Cart
