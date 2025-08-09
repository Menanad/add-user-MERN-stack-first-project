const mongoose = require("mongoose")
const Schema = mongoose.Schema;


const articleSchema = new Schema({
    firstName:String,
    lastName:String,
    email:String,
    phoneNumber:String,
    age:Number,
    country:String,
    gender:String,
},{timestamps:true})

const User = mongoose.model("user",articleSchema)
module.exports = User 


