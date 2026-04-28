import React, { useState } from 'react'
import Button from '../components/Button'
import axios, { AxiosHeaders } from 'axios'

const AddCategory = () => {
    
    const [category,setCategory] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        try{

          const token = localStorage.getItem('token')

          const res = await axios.post("http://localhost:3000/api/category",{Category: category},{headers: {'Authorization': `Bearer ${token}`}})
          console.log(res.data.message)
          alert("Category Added Successfully")
        }catch(error){
          console.log("Error:", error)
          alert("Failed to add category")
        }
        
    }
  return (
    <>
       <div className='add-product'>
        <form onSubmit={handleSubmit} className='add-product-form'>
          <label>Add Category: </label>
          <input type='text' onChange={(e) => setCategory(e.target.value)} /> <br />
          <Button title={"Add Category"} className={"add-product-btn"} />
        </form>
      </div>
    </>
  )
}

export default AddCategory