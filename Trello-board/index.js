const express = require("express");
const jwt = require("jsonwebtoken");
const { authMiddleware } = require("./authMiddleware")
const {userModel, organizationModel} = require("./models");
const { default: mongoose } = require("mongoose");
require("dotenv").config();

let BOARD_ID = 1;
let ISSUES_ID = 1;


const BOARDS = [];

const ISSUES = [];

const app = express();
app.use(express.json());

// CREATE
app.post("/signup",async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // we have to await as this respond with promise.
    const userExists =await userModel.findOne({
        username,
    })
    if (userExists) {
        res.status(411).json({
            message: "User with this username already exists"
        })
        return;
    }
const newUser = await userModel.create({
    username: username,
    password: password
})

    res.json({
        id: newUser._id,
        message: "You have signed up successfully"
    })

})

app.post("/signin",async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await userModel.findOne({
        username: username,
        password: password
    })
    if (!userExists) {
        res.status(403).json({
            message: "Incorrect credentials"
        })
    }

    const token = jwt.sign({ 
        // userId: userExists._id - this shows error.
        userId: userExists.id
    }, "attlasiationsupersecret123123password");
    // create a jwt for the user

    res.json({
        token
    })
})

// AUTHENTICATED ROUTE - MIDDLEWARE
app.post("/organization", authMiddleware, async (req, res) => {
    const userId = req.userId

    const newOrg = await organizationModel.create({
        title: req.body.title,
        description: req.body.description,
        admin: userId,
        members: []
    })
    res.json({
        id: newOrg._id,
        message:"Organization created"
    })
})

app.post("/add-member-to-organization", authMiddleware, async(req, res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUserUsername = req.body.memberUserUsername;

    const organization = await organizationModel.findOne({
        _id: organizationId
    })

    if (!organization || organization.admin.toString() !== userId) {
        res.status(411).json({
            message: "Either this org doesnt exist or you are not an admin of this org"
        })
        return
    }

    const memberUser = await userModel.findOne({
        username: memberUserUsername
    })

    if (!memberUser) {
        res.status(411).json({
            message: "No user with this username exists in our db"
        })
        return
    }

    // organization.members.push(memberUser.id);
    await organizationModel.updateOne({
        _id: organizationId
    },{
        $push: {
            members: memberUser._id
         }
    })
    
    // 2nd way
    // organization.members.push(memberUser._id)
    // await organization.save();
    

    res.json({
        message: "New member added!"
    })
})

app.post("/board", (req, res) => {

})

app.post("/issue", (req, res) => {

})

//GET endpoints
app.get("/organization", authMiddleware, async(req, res) => {
    const userId = req.userId;
    const organizationId = req.query.organizationId; // "1"

    // const organization = ORGANIZATIONS.find(org => org.id === organizationId);
    const organization =await organizationModel.findOne({
        _id: organizationId
    })
    console.log(organization);
    
    if (!organization || organization.admin.toString()!== userId) {
        res.status(411).json({
            message: "Either this org doesnt exist or you are not an admin of this org"
        })
        return
    }

    // res.json({
    //     organization: {
    //         ...organization,
    //         members: organization.members.map(memberId => {
    //             const user = USERS.find(user => user.id === memberId);
    //             return {
    //                 id: user.id,
    //                 username: user.username
    //             }
    //         })
    //     }
    // })

    res.json({
        organization: organization
    })
})

app.get("/boards", (req, res) => {


})

app.get("/issues", (req, res) => {

})

app.get("/members", (req, res) => {

})


// UPDATE
app.put("/issues", (req, res) => {

})

//DELETE -- FIND THE GBUG and fix it
app.delete("/members", authMiddleware, async(req, res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUserUsername = req.body.memberUserUsername;

    const organization = await organizationModel.findOne({
        _id: organizationId
    })

    if (!organization || organization.admin.toString() !== userId) {
        res.status(411).json({
            message: "Either this org doesnt exist or you are not an admin of this org"
        })
        return
    }

    const memberUser =await userModel.findOne({
        username: memberUserUsername
    })

    if (!memberUser) {
        res.status(411).json({
            message: "No user with this username exists in our db"
        })
        return
    }

    const resp = await organizationModel.updateOne({
        _id: organizationId,
    },{
       $pull: {
            members: new mongoose.Types.ObjectId(memberUser._id)
        }
    })
    console.log(resp);
    

    res.json({
        message: "member deleted!"
    })
})

app.listen(3000);