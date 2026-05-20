import React from 'react'

const cartItem = {
  name: 'Lorem ipsum dolor sit amet',
  image: 'https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-2.webp',
  color: 'Black',
  size: 'M',
  price: '$89.99',
  quantity: 1,
  total: '$89.99',
}

const shippingOptions = [
  { id: 'standard', label: 'Standard Delivery', price: '$4.99' },
  { id: 'express', label: 'Express Delivery', price: '$12.99' },
  { id: 'free', label: 'Free Shipping (Orders over $300)', price: '' },
]

const Cart = () => {
  return (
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

            <article className="cart-item-card">
              <div className="cart-product">
                <div className="cart-product-image-wrap">
                  <img className="cart-product-image" src={cartItem.image} alt={cartItem.name} />
                </div>

                <div className="cart-product-copy">
                  <h2 className="cart-product-title">{cartItem.name}</h2>

                  <div className="cart-product-meta">
                    <span>Color: {cartItem.color}</span>
                    <span>Size: {cartItem.size}</span>
                  </div>

                  <button type="button" className="cart-remove-button">
                    <span aria-hidden="true">🗑</span>
                    Remove
                  </button>
                </div>
              </div>

              <div className="cart-price">{cartItem.price}</div>
              <div className="cart-quantity">
                <span className="quantity-pill">{cartItem.quantity}</span>
              </div>
              <div className="cart-total">{cartItem.total}</div>
            </article>
          </div>

          <aside className="order-summary-card">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>$269.96</strong>
            </div>

            <div className="summary-row summary-shipping-row">
              <span>Shipping</span>
              <div className="shipping-options" role="group" aria-label="Shipping options">
                {shippingOptions.map((option) => (
                  <label key={option.id} className="shipping-option">
                    <input type="radio" name="shipping" defaultChecked={option.id === 'standard'} />
                    <span className="shipping-option-ui" aria-hidden="true" />
                    <span className="shipping-option-text">
                      {option.label}
                      {option.price ? ` - ${option.price}` : ''}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="summary-row">
              <span>Tax</span>
              <strong>$27.00</strong>
            </div>

            <div className="summary-row discount-row">
              <span>Discount</span>
              <strong>- $0.00</strong>
            </div>

            <div className="summary-total-card">
              <span>Total</span>
              <strong>$301.95</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Cart