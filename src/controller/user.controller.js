const {getDb} = require("../config/db")
const AppError = require("../error/AppError")
const service = require("../services/user")

async function allUsers(req, res, next) {
    // #swagger.tags = ['Users']
    // #swagger.description = 'Get all users'
    try {
        const db = await getDb()
        const users = await service.GetAllUsers(db.collection("user"))
        console.log(users)
        res.status(200).json({
            users
        })
    }catch(err) {
        next(err)
    }
}

async function getUser(req, res, next) {

    // #swagger.tags = ['Users']
    // #swagger.description = 'Get a user by ID'
    const userId = req.params.id

    try {
        const db = await getDb()
        const user = await service.GetUser(db.collection("user"), userId)
        if (!user) {
            throw new AppError(404, "User not found")
        }
        res.status(200).json({
            user
        })
    }catch(err) {
        next(err);
    }
}

async function createUser(req, res, next) {
    // #swagger.tags = ['Users']
    // #swagger.description = 'Create a new user'
    try {
        console.log('here')
        const {firstName, lastName, email, username, password} = req.body;
        // Sanitize input

        const db = await getDb();
        const user = await service.CreateUser(db.collection("user"), {firstName, lastName, email, username, password})

        res.status(201).json({user})
    }catch(err) {
        next(err)
    }
}

async function updateUser(req, res, next) {
        // #swagger.tags = ['Users']
        // #swagger.description = 'Update a user'

    try {
        const userId = req.params.id
        const {firstName, lastName, email, username} = req.body;
        // Sanitize input

        const db = await getDb();
        const user = await service.UpdateUser(db.collection("user"), userId, {firstName, lastName, email, username})
        res.status(200).json({user})
    }catch(err){
        next(err)
    }
}

async function createStory(req, res, next) {
    // #swagger.tags = ['Stories']
    // #swagger.description = 'Create a story for a user'
    try {
        const userId = req.params.id
        // console.log(userId)
        const db = await getDb();

        const {title, content} = req.body
        const story = await service.createStory(db.collection("stories"), userId, {title, content})
        res.status(201).json({story})
    }catch(err) {
        next(err)
    }
}

async function getUsersStories(req, res, next) {
        // #swagger.tags = ['Stories']
        // #swagger.description = 'Get all stories belonging to a user'
    try{
        const userId = req.params.id
        const db = await getDb()
        const stories = await service.getStories(db.collection("stories"), userId)
        res.status(200).json({
            stories
        })
    }catch(err) {

    }
}

async function changePassword(req, res, next) {
       // #swagger.tags = ['Users']
    // #swagger.description = 'Change user password'
    try {
        const userId = req.params.id
        const np = req.body.password
        const db = await getDb()
        const logic = await service.changePassword(db.collection("user"), userId, np)
        res.status(200).json({
            message: "Password Changed Successfully",
            logic
        })
    }catch(err) {
        next(err) 

    }
}

module.exports = {allUsers, 
    getUser,
    createUser,
    updateUser,
    createStory,
    getUsersStories,
    changePassword}