const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require('express')
const app = express()
const mongoose = require('mongoose');
const port = 3000
const cors = require('cors');


app.use(cors());
app.use(express.json())

mongoose.connect("mongodb+srv://test:PibYGIZKLb0UOwMw@cluster-1.yhkwhtj.mongodb.net/ecommerce?appName=Cluster-1")
    .then(() => { console.log("MongoDB is Connected") })
    .catch((error) => {
        console.log("Failed to Connect MongoDB", error)
    })
app.get('/', (req, res) => {
    res.send("Hello from backend, It's is Running!!")
})

//Schema (first schema, schema-model,using model crud operations)
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    }

})

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        requied: true,
    },
    price: {
        type: Number,
        requied: true,
    }

})

//Model
const Product = mongoose.model("product", ProductSchema)

app.post('/api/add-product', async (req, res) => {

    try {
        console.log("Data From Frontend ===> ", req.body)
        const { name, price, des } = req.body;
        console.log(name, price, des)

        const result = await Product.create({
            name: name,
            description: des,
            price: price
        })
        console.log("Result",result)

         res.status(201).send({
            message: "Product is Added Successfully"
        })
    }
    catch (error) {
        console.log("Error Adding Product")
        res.status(500).send({ message: "Failed to add Product", error: error.message })
    }
})

app.listen(port, () => {
    console.log(`Example listening on port ${port}`)
})
