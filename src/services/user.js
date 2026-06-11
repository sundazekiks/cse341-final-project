const {ObjectId} = require("mongodb")
const {User} = require("../models/user")
const bcrypt = require("bcryptjs")

const service = {
    GetAllUsers: async (db) => {
        return await db.find().toArray()
    },
    GetUser: async (db, userId) => {
        const id = new ObjectId(userId)
        return await db.findOne({_id: id})
    },
    CreateUser: async (db, {firstName, lastName, email, username, password}) => {
        // Salt for hashing
        const salt = await bcrypt.genSalt(16)
        // Hash password
        const hashed_password = await bcrypt.hash(password, salt)
        // Generate an document from the model
        const user_document = User({firstName, lastName, email, username, hashed_password});

        return await db.insertOne(user_document)
    }
}

module.exports = service