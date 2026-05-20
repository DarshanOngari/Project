const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require('express')
const app = express()
const mongoose = require('mongoose');
require('dotenv').config()
const port = process.env.PORT 
const cors = require('cors');
const fs = require('fs')
const imageUpload = require ('./routes/imageUpload')
const addProduct = require ('./routes/addProduct');
const addCategory = require("./routes/addCategory");
const auth = require('./routes/auth')
const cart = require('./routes/cart')
const swaggerUI = require('swagger-ui-express')
const swaggerSpec = require("./config/swagger");


app.use(cors());
app.use(express.json())
app.use("/api-docs",swaggerUI.serve, swaggerUI.setup(swaggerSpec))

app.use((req,res,next)=>{
    const logentry = `\n${new Date().toISOString()}: ${req.method}: ${req.path}`
    fs.appendFile("logs.txt",logentry,(err)=>{
       if(err) console.log("Login Failed",err)
    })
    next()
})

mongoose.connect(process.env.MONGODB_URI)
    .then(() => { console.log("MongoDB is Connected") })
    .catch((error) => {
        console.log("Failed to Connect MongoDB", error)
    })
    
app.get('/', (req, res) => {
    res.type('json');
    res.send("Hello from backend, It's is Running!!")
})

app.use('/api',imageUpload)
app.use('/api',addProduct)
app.use('/api',addCategory)
app.use('/api/auth',auth)
app.use('/api/cart',cart)


app.listen(port, () => {
    console.log(`Example listening on port ${port}`)
})

