const express = require('express')
const app = express()
const port = 3000
const cors = require('cors')

app.use(cors());
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Hello")
})

app.post('/api/add-product',(req,res)=>{
    console.log("req.body ===> ",req.body)
    const {name,price,des} = req.body
    console.log(name,price,des)

    res.send({Message: "Product is Added"})
})

app.listen(port,()=>{
    console.log(`Example listening on port ${port}`)
})
