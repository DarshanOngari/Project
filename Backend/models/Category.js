const mongoose = require('mongoose')

const CategorySchema = new mongoose.Schema({
    Category:{
        type:String,
        unique:true
    }
})

module.exports = mongoose.model("Category",CategorySchema)