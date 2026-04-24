const express=require("express")
const jwt= require("jsonwebtoken")
const {todoModel, userModel} = require("./models")
const { auth } = require("./authMiddleware")

const app=express()
app.use(express.json())

app.post("/signup",async function(req,res){
    const username= req.body.username
    const password = req.body.password

    const existingUser = await userModel.findOne({
        username: username,
        password: password
    })
    if(existingUser){
        res.status(403).json({
            message: "User already exists"
        })
        return
    }
    const newUser = await userModel.create({
        username: username,
        password: password
    })
    res.json({
        id: newUser._id
    })
})

app.post("/signin",async function(req,res){
    const username=req.body.username
    const password=req.body.password

    const userExists = await userModel.findOne({
        username: username,
        password: password
    })
    
    if(!userExists){
        res.status(403).json({
            message:"User with this credentials does not exists"
        })
    }
    const token = jwt.sign({
        userId: userExists.id
    }, "secretKey123")
    res.json({
        token
    })
})

app.post("/todo", auth ,async function(req,res){
    const title= req.body.title
    const description=req.body.description
    const userId=req.userId

    const newTodod = await todoModel.create({
        title,
        description,
        userId
    })
    res.json({
        message:"Todo Created"
    })
})

app.get("/todos",auth,async function(req,res){
    const userId= req.userId

    const Todos =await todoModel.find({userId})
    res.json({
        todos: Todos
    })
})

// app.delete("/todo/:todos", function(req,res){
//     const todoId = req.
// })

app.listen(3000)