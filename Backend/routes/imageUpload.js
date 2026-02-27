const express = require('express')
const router = express.Router()
const multer = require('multer')
const ImageKit = require ('imagekit')


const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
})

// Multer Setup (store in memory)
const storage = multer.memoryStorage()
const upload = multer({storage: storage})

router.post('/upload-image', upload.single("image"), async (req,res)=>{
    try{
        if(!req.file){
            return res.status(400).send({ message: "No file uploaded" })
        }
        
        const result = await imagekit.upload({
            file: req.file.buffer,
            fileName: Date.now() + "-" + req.file.originalname,
            folder: "/ecommerce"
        })

        res.status(200).send({ url: result.url })
    }catch(error){
        console.log("Error Uploading Image",error)
        res.status(500).send({message: "Failed to upload image", error: error.message})
    }
})

module.exports = router