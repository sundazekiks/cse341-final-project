const {Router} = require("express")
const controller = require("../controller/user.controller")

const user = Router()

user.get('/', controller.allUsers)

user.get('/:id', controller.getUser)

user.post('/', controller.createUser)

user.patch('/:id', controller.updateUser)
// Change Password for user
user.patch("/cpu/:id", controller.changePassword)

// User creates a story
user.post('/createStory/:id', controller.createStory)

// Get All user's stories
user.get('/stories/:id', controller.getUsersStories)


module.exports = user;