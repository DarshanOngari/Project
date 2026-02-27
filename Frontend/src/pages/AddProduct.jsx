import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Button from '../components/Button'

const AddProduct = () => {

  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    des: '',
    price: ''
  })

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

      // 2) save product in DB with image URL
      console.log("Sending Data", form)
      await axios.post('http://localhost:3000/api/add-product', {
        name: form.name,
        des: form.des,
        price: form.price,
        image: imageUrl,
      })
      alert("Product Added Successfully")
      setForm({ name: '', des: '', price: '' })
      setImage(null)
      e.target.reset();
    }
    catch (error) {
      console.log("Error")
      alert("Failed to Add Product")
    } finally {
      setLoading(false)
    }
  }


  return (
    <>
      <div className='add-product'>
        <form onSubmit={handleSubmit} className='add-product-form'>
          <label>Product Image: </label>
          <input type='file' onChange={(e) => setImage(e.target.files[0])} /> <br />
          <label>Product Name: </label>
          <input type='text' onChange={(e) => setForm({ ...form, name: e.target.value })} /> <br />
          <label>Product Description: </label>
          <input type='text' onChange={(e) => setForm({ ...form, des: e.target.value })} /> <br />
          <label>Product Price: </label>
          <input type='number' onChange={(e) => setForm({ ...form, price: e.target.value })} /> <br />
          <Button title={loading ? "Uploading.." : "Add Product"} className={"add-product-btn"} />
        </form>
      </div>
    </>
  )
}

export default AddProduct