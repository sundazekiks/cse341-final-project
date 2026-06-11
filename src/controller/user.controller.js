const {getDb} = require("../config/db")
const AppError = require("../error/AppError")
const service = require("../services/user")

async function allUsers(req, re, next) {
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

module.exports = {allUsers, getUser, createUser}