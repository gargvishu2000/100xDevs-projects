
const mongoose = require("mongoose")    
mongoose.connect("mongodb+srv://legendcoder0007_db_user:GTf15ezjSdhcVo1l@100xapps.2gjgumx.mongodb.net/Trello")
const userSchema = mongoose.Schema({
    username: String,
    password: String
})

const organizationScgema = mongoose.Schema({
    title: String,
    description: String,
    admin : mongoose.Types.ObjectId,
    members: [mongoose.Types.ObjectId]
})

const userModel = mongoose.model("users", userSchema)
const organizationModel = mongoose.model("organization", organizationScgema)

module.exports={
    organizationModel,
    userModel
}