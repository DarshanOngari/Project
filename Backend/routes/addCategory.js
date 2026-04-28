const express = require('express')
const router = express.Router();
const Category = require("../models/Category")
const authMiddleware = require("../middleware/auth")

router.post('/category', authMiddleware, async (req,res)=>{
    try{
        console.log("Data From Frontend ===> ", req.body)
        const {Category : categoryname} = req.body
        const result = await Category.create({
            Category:categoryname
        })
        console.log("Result",result)
        res.status(201).send({
            message: "Category is Added Successfull",
            Category:result
        })
    }catch(error){
        console.log("Error Adding Product")
        res.status(500).send({ message: "Failed to add Product", error: error.message })
    }
    
})

router.get('/category',async (req,res)=>{
    try{
        const category = await Category.find()
        res.json(category)
    }catch(error){
        console.log(error)
        res.status(500).send({message:"Failed to Get Category",error: error.message})
    }
})

module.exports = router;