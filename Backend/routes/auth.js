const express = require('express')
const router = express.Router()
const User = require('../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const Secret = process.env.JWT_SECRET

/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserSignup'
 *     responses:
 *       200:
 *         description: User registered successfully
 *       400:
 *         description: Invalid input or user already exists
 */
router.post('/signup', async (req,res)=>{
    const {name,email,password,role} = req.body
    
    const hashedPassword = await bcrypt.hash(password,10)

    try{
        const user = await User.create({name,email,password:hashedPassword,role})
        res.json({message:"Registered Sucessfully"})
    }catch(error){
        res.status(400).json(error)
    }
})


/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserLogin'
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: User not found or invalid credentials
 *       500:
 *         description: Server error
 */
router.post('/login', async (req,res)=>{
    const {email,password} = req.body

    try {
        const user = await User.findOne({email})
        if(!user) return res.status(400).json({message: "User Not Found"})

        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch) return res.status(400).json({message: "Invalid Credentials"})

        const token = jwt.sign({id:user._id,role:user.role},Secret,
            {expiresIn:'1h'}
        )
        res.json({
            token,
            userdata:{
                name:user.name,
                role:user.role,
                userId:user._id
            }
        })
    } catch (error) {
        res.status(500).json({ error: "Server error" })
    }
})

module.exports = router
