const mongoose = require('mongoose')
const  postSchema =new mongoose.Schema({
    img:"string",
    caption :"string",  
    // likes : Number,
    // comments : Number
})

const postModel = mongoose.model("post",postSchema)
module.exports = postModel