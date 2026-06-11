const {ObjectId} = require("mongodb")
const {User} = require("../models/user")
const Story = require("../models/story")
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
        // add unique value for email and username

        // Salt for hashing
        const salt = await bcrypt.genSalt(16)
        // Hash password
        const hashed_password = await bcrypt.hash(password, salt)
        
        // Generate an document from the model
        const user_document = User({firstName, lastName, email, username, hashed_password});
        
        return await db.insertOne(user_document)
    },
    UpdateUser: async (db, userId, {firstName, lastName, email, username}) => {
        const userIds = new ObjectId(userId)
        const query = {_id: userIds}
        const update = {$set: {firstName, lastName, email, username}}
        return db.updateOne(query, update)
    },
    createStory: async (db, userId, {title, content}) => {
        const ownerId = new ObjectId(userId)
        const story_document = Story({title, content, ownerId})
        return await db.insertOne(story_document)
    },
    getStories: async (db, ownerId) => {
        const id = new ObjectId(ownerId)
        return db.find({ownerId: id}).toArray()
    },
    changePassword: async (db, userId, newPassword) => {
        const id = new ObjectId(userId)
        // Hash password
        const salt = await bcrypt.genSalt(10)
        const HashedPassword = await bcrypt.hash(newPassword, salt)

        // Change the password from the document
        const query = {_id: id}
        const update = {$set: {password: HashedPassword}}

        const changing = await db.updateOne(query, update)

        return changing;
    }
}

module.exports = service