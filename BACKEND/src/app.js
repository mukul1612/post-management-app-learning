 const express = require('express')
 const multer = require('multer') 
 const uploadFile = require('./services/storage.service')    
 const postModel = require('./models/post.model')   
 const cors = require('cors')
 
 

const app = express()
app.use(express.json()) //you for raw data
app.use(cors())
const upload = multer({storage:multer.memoryStorage() }) //use for form data

app.post('/create-post',upload.single('img'),async (req,res)=>{
    const result =await uploadFile(req.file)
    const post = await postModel.create({img:result.url,caption:req.body.caption})
    return res.status(201).json({
        message:"File uploaded successfully",
        post:post
    })
    

})

app.get('/posts',async (req,res)=>{
    const posts = await postModel.find()
    return res.status(200).json({
        posts:posts
    })
})



module.exports = app
