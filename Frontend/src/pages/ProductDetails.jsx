import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

    const { id } = useParams();
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const getProduct = async () => {
            try {
                setLoading(true)
                setError("")

                const isMongoProduct = /^[a-f\d]{24}$/i.test(id)
                const url = isMongoProduct
                    ? `http://localhost:3000/api/products/${id}`
                    : `https://dummyjson.com/products/${id}`

                const response = await fetch(url)

                if (!response.ok) {
                    throw new Error("Product not found")
                }

                const data = await response.json()
                setProduct(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        getProduct()
    }, [id])

    if (loading) {
        return <h1 style={{ textAlign: "center", margin: "2rem 0" }}>Loading..</h1>
    }

    if (error || !product) {
        return <h1 style={{ textAlign: "center", margin: "2rem 0" }}>{error || "Product not found"}</h1>
    }

    const imageUrl = Array.isArray(product.images) ? product.images[0] : product.image
    const title = product.title || product.name
    const category = product.category?.Category || product.category || "General"

    return (
        <>
            <div className="product-detail">
                <img src={imageUrl} alt={title} height="600px" />
                <div className="product-detail-info">
                    <span>{category}</span>
                    <h2>{title}</h2>
                    <p>{product.description}</p>
                </div>
            </div>
        </>
    )
}

export default ProductDetails
