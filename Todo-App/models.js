
const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://legendcoder0007_db_user:GTf15ezjSdhcVo1l@100xapps.2gjgumx.mongodb.net/todo")
const userSchema = mongoose.Schema({
    username: String,
    password: String
})

const todoSchema = mongoose.Schema({
    title: String,
    description: String,
    userId: mongoose.Types.ObjectId
})

const userModel = mongoose.model("users", userSchema)
const todoModel = mongoose.model("todos", todoSchema) 

module.exports= {
    userModel,
    todoModel
}