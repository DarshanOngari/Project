const jwt = require('jsonwebtoken')
const { rawListeners } = require('../models/User')

const authMiddlware = (req,res,next) =>{
    
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(401).json({message: 'Authorization Header missing'})
    }

    const token = authHeader.split(" ")[1];
    
    if(!token){
        return res.status(401).json({message: "Token Missing"})
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        req.user = decoded
        console.log(decoded)
        next()
    }catch(error){
        return res.status(401).json({message: 'Invalid or Expired',
            error:error.message
        })
    }


}

module.exports = authMiddlware