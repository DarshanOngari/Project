import React from 'react'
import { FaTruck, FaMoneyBill, FaPercent, FaHeadset } from 'react-icons/fa';

const Features = () => {
  return (
    <div className="features">
        <div className="feature-mini">
            <FaTruck className='icon' />
            <h3>Free Shipping</h3>
            <p>Nulla sit morbi vestibulum eros duis amet, consectetur vitae lacus. Ut quis tempor felis sed nunc viverra.</p>
        </div>
        <div className="feature-mini">
            <FaMoneyBill className='icon' />
            <h3>Money Back</h3>
            <p>Nulla sit morbi vestibulum eros duis amet, consectetur vitae lacus. Ut quis tempor felis sed nunc viverra.</p>
        </div>
        <div className="feature-mini">
            <FaPercent className='icon' />
            <h3>Discount Offers</h3>
            <p>Nulla sit morbi vestibulum eros duis amet, consectetur vitae lacus. Ut quis tempor felis sed nunc viverra.</p>
        </div>
        <div className="feature-mini">
            <FaHeadset className='icon' />
            <h3>24/7 Support</h3>
            <p>Nulla sit morbi vestibulum eros duis amet, consectetur vitae lacus. Ut quis tempor felis sed nunc viverra.</p>
        </div>
    </div>
  )
}

export default Features