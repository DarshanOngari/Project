import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Button from '../components/Button'
import { useEffect } from 'react'
import Card from '../components/Card'

const AddProduct = () => {

  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [products,setProducts] = useState([])
  const [category,setCategory] = useState([])
  const [editId,setEditId] = useState(null)
  const [form, setForm] = useState({
    name: '',
    des: '',
    price: '',
    category: ''
  })

  const token = localStorage.getItem('token')


  const AllProducts = async () => {
    const res = await axios.get('http://localhost:3000/api/products')
    console.log(res.data)
    setProducts(res.data)
  }

  const getCategory = async () =>{
    const res = await axios.get('http://localhost:3000/api/category')
    console.log(res.data)
    setCategory(res.data)
  }

  const handleEdit = (p)=>{
    setForm({
    name: p.name,
    des: p.description,
    price: p.price,
    category: p.category._id
    })
    setEditId(p._id)
  }

  const handleDelete = async(id) =>{
    try{
      await axios.delete(`http://localhost:3000/api/delete-product/${id}`,{headers:{'Authorization': `Bearer ${token}`}})
      alert("Product Deleted")
      AllProducts()
    }catch(err){
      alert("Failed to delete",err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true)
      // 1-Upload Image
      const imageData = new FormData()
      imageData.append("image", image);

      const uploadRes = await axios.post('http://localhost:3000/api/upload-image', imageData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const imageUrl = uploadRes.data.url;
      console.log("Sending Data", form)
      // 2) save product in DB with image URL
      if(editId){
        await axios.put(`http://localhost:3000/api/edit-product/${editId}`, {
        name: form.name,
        des: form.des,
        price: form.price,
        category: form.category,
        image: imageUrl,
        },{headers:{'Authorization': `Bearer ${token}`}})
        alert("Product Updated Successfully")
      }else{ 
        await axios.post('http://localhost:3000/api/add-product', {
        name: form.name,
        des: form.des,
        price: form.price,
        category: form.category,
        image: imageUrl,
        },
      {headers:{'Authorization':`Bearer ${token}`}})
        alert("Product Added Successfully")
      }
      setForm({ name: '', des: '', price: '', category: '' })
      setImage(null)
      setEditId(null)
      e.target.reset();
      AllProducts()
    }
    catch (error) {
      console.log("Error")
      alert("Failed to Add Product")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    AllProducts()
    getCategory()
  }, [])


  return (
    <>
      <div className='add-product'>
        <form onSubmit={handleSubmit} className='add-product-form'>
          <label>Category:</label>
          <select value={form.category} onChange={(e)=>setForm({...form, category: e.target.value})}>
            <option value="">Select Category</option>
            {
              category.map((cat)=>{
                return <option key={cat._id} value={cat._id}>{cat.Category}</option>
              })
            }
          </select>
          <label>Product Image: </label>
          <input type='file' onChange={(e) => setImage(e.target.files[0])}  required/> <br />
          <label>Product Name: </label>
          <input type='text' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}  required/> <br />
          <label>Product Description: </label>
          <input type='text' value={form.des} onChange={(e) => setForm({ ...form, des: e.target.value })} required/> <br />
          <label>Product Price: </label>
          <input type='number' value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required/> <br />
          <Button title={loading ? "Uploading.." : editId ? "Update Product" : "Add Product"} className={"add-product-btn"} />
        </form>
      </div>
      <div className="shop">
        
      </div>
      {/* <div className="items"> */}
         {
        products.map((product) => {
          return <> 
          <Card 
          key={product._id}
          imgUrl={product.image} 
          title={product.name} 
          brand={product.description} 
          price={product.price} 
          category={product.category.Category}  />
            <button onClick={()=>handleEdit(product)}>Edit</button>
            <button onClick={()=>handleDelete(product._id)}>Delete</button>
          </> 

        })
      }
      {/* </div> */}
    </>
  )
}

export default AddProduct