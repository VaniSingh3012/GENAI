const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "username already taken"],
        required:true,
    },
    email: {
        type: String,
        unique:[true,"account already exist with this email address"],
        required:true,
        
    },
    password: {
        type: String,
        reuired:true,
    }
})

const userModel = mongoose.model("user", userSchema)//mongoose ke andar humara ek method hota hai model jo hume btata hai ki user ka data kis collection ke andar store ho rha hoga to yahan store ho rha hai in user
module.exports = userModel
