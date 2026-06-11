const {Router} = require("express")
const controller = require("../controller/user.controller")

const user = Router()

user.get('/', controller.allUsers)

user.get('/:id', controller.getUser)

user.post('/', controller.createUser)


module.exports = user;