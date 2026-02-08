import { useEffect, useState } from 'react'
import Card from '../components/Card'

const Shop = () => {

  const[products,setProducts] = useState([])
  const[loading,setLoading] = useState(true)

  useEffect(()=>{
    fetch("https://dummyjson.com/products")
      .then(response => response.json())
      .then((data) => {
        console.log(data)
        setProducts(data.products)
        setLoading(false)
      })
      .catch(error => console.log("Error: ",error))
  },[])

  if(loading){
    return <h1 style={{textAlign:"center",margin: "2rem 0"}}>Loading..</h1>
  }

  return (
            <div className="shop">
              <h2>Best Sellers</h2>
              <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
              <div className="items">
                {
                  products.map((product)=>{
                    return(
                      <Card imgUrl={product.images} title={product.title} brand={product.brand} price={product.price} category={product.category} id={product.id}/>
                    )
                  })
                }                
              </div>
            </div>
  )
}

export default Shop