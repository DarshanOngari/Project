import { useEffect, useState } from 'react'
import Card from '../components/Card'
import axios from "axios";

const Shop = () => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const getProducts = async () => {
      try {
        const mongoRes = await axios.get("http://localhost:3000/api/products")
        const dummyRes = await axios.get("https://dummyjson.com/products")
        setProducts([...mongoRes.data, ...dummyRes.data.products]);
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false);
      }

    }

    // fetch("https://dummyjson.com/products")
    //   .then(response => response.json())
    //   .then((data) => {
    //     console.log(data)
    //     setProducts(data.products)
    //     setLoading(false)
    //   })
    //   .catch(error => console.log("Error: ",error))

    getProducts();

  }, [])

  if (loading) {
    return <h1 style={{ textAlign: "center", margin: "2rem 0" }}>Loading..</h1>
  }

  const handdleAddtoCart = async (product)=> {
      const user = JSON.parse(localStorage.getItem("user"))
      const userId = user.userId

      try{
        console.log(userId)
        console.log(product)

        await axios.post('http://localhost:3000/api/cart/add', {
            userId,
            productId: product._id,
          }
        )
        alert("Product Added to Cart")
      }
      catch(error){

        console.log(error)
        alert("Failed to add Item")
      
      }
  }

  console.log(products)

  return (
    <div className="shop">
      <h2>Best Sellers</h2>
      <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      <div className="items">
        {
          products.map((product) => {
            return (
              <Card
              key={product._id || product.id }
              imgUrl={product.images || product.image} 
              title={product.title || product.name} 
              brand={product.brand|| "My Store"} 
              price={product.price} 
              category={product.category?.Category || product.category || "General"}
              id={product._id || product.id}
              handdleAddtoCart={() => {handdleAddtoCart(product)}}
              
              />
            )
          })
        }
      </div>
    </div>
  )
}

export default Shop