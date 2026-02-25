import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Button from '../components/Button'

const AddProduct = () => {

  const [form,setForm] = useState({
    name:'',
    des: '',
    price:''
  })
  
  const handleSubmit = async(e) =>{
    try{
      console.log("Sending Data",form)
      e.preventDefault();
      await axios.post('http://localhost:3000/api/add-product',form)
      alert("Product Added SucessFully")
    }
    catch(error){
      console.log("Error")
      alert("Failed to Add Product")
    }
  }


  return (
    <>
        <div className='add-product'>
            <form onSubmit={handleSubmit} className='add-product-form'>
                <label>Product Image: </label>
                <input type='file'/> <br />
                <label>Product Name: </label>
                <input type='text' onChange={(e) =>setForm({...form, name: e.target.value})} /> <br />
                <label>Product Description: </label>
                <input type='text' onChange={(e) =>setForm({...form, des: e.target.value})} /> <br />
                <label>Product Price: </label>
                <input type='number' onChange={(e)=>setForm({...form, price: e.target.value})} /> <br />
                <Button title={"Add Product"} className={"add-product-btn"}/>
            </form>
        </div>
    </>
  )
}

export default AddProduct