import React from 'react'
import Button from './Button'
import { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
    const navigate = useNavigate()
    
    useEffect(()=>{
        axios.get('http://localhost:3000')
        .then(res => console.log(res.data))
    },[])
  return (
    <section className="hero">
        <div className="hero-left">
            <div className="hero-left-content">
                <span className="badge">New Collection 2025</span>
            <h1>Discover Stylish <span>Fashion</span> For Every Season</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Vestibulum ante ipsum primis in faucibus.</p>
            <div className="button-group">
                <Button title={"Shop Now"} onClick={() => navigate('/shop')}/>
                <Button title={"View Collection"} onClick={() => navigate('/shop')}/>
            </div>
            </div>
        </div>
        <div className="hero-right">
               <img src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-f-9.webp" alt="Hero" style={{maxWidth: '100%', height: 'auto'}} />
               <div className="floating-product">
                <div>
                      <img src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-4.webp" alt="Product" />
                </div>
                <div className="product-info">
                    <h4>Summer Collection</h4>
                    <span className="price">$89.99</span>
                </div>
               </div>
             <div className="floating-product-2">
                <div>
                    <img src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-4.webp" alt="Product" />
                </div>
                <div className="product-info">
                    <h4>Summer Collection</h4>
                    <span className="price">$89.99</span>
                </div>
            </div>
            <div className="offer-badge">
                <span style={{fontSize: '1.3rem', paddingBottom: '2px'}}>30%</span>
                <span style={{fontSize: '1rem'}}>OFF</span>
            </div>
        </div>
    </section>
  )
}

export default Banner
