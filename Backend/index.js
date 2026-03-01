const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require('express')
const app = express()
const mongoose = require('mongoose');
require('dotenv').config()
const port = process.env.PORT 
const cors = require('cors');
const imageUpload = require ('./routes/imageUpload')
const addProduct = require ('./routes/addProduct');
const addCategory = require("./routes/addCategory");

app.use(cors());
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI)
    .then(() => { console.log("MongoDB is Connected") })
    .catch((error) => {
        console.log("Failed to Connect MongoDB", error)
    })
    
app.get('/', (req, res) => {
    res.send("Hello from backend, It's is Running!!")
})

app.use('/api',imageUpload)
app.use('/api',addProduct)
app.use('/api',addCategory)


app.listen(port, () => {
    console.log(`Example listening on port ${port}`)
})

//Schema (first schema, schema-model,using model crud operations)
// const UserSchema = new mongoose.Schema({
//     name: {
//         type: String,
//         required: true,
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true,
//     },
//     password: {
//         type: String,
//         required: true,
//     }

// })