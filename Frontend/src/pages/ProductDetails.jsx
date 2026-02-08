import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

    const {id} = useParams();
    const [product,setProduct] = useState(null)
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        fetch(`https://dummyjson.com/products/${id}`)
        .then(response => response.json())
        .then((data) =>{
            console.log(data)
            setProduct(data)
            setLoading(false)
        })
    },[id])

    if(loading){
        return <h1 style={{textAlign:"center",margin: "2rem 0"}}>Loading..</h1>
    }

    return (
    <>
    <div className="product-detail">
            <img src={product.images} alt="" height="600px"/>
            <div className="product-detail-info">
                <span>{product.category}</span>
                <h2>{product.title}</h2>
                
                <p>{product.description}</p>
            </div>
    </div>
    </>
  )
}

export default ProductDetails