const mongoose = require('mongoose')

// Schema (first schema, schema-model,using model crud operations)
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
    },
    role:{
        type:String,
        enum:['admin','user'],
        default:'user'
    }

})

module.exports = mongoose.model('User',UserSchema)