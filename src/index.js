const express = require("express")
const body_parser = require("body-parser")
const cors = require("cors")
const {config} = require("dotenv")


config();

const {run, getDb} = require("./config/db")
const Error = require("./error/ErrorHandler")
const app = express()

// Route Imports
const users = require("./routes/user.route") 



// Libraries
// Middlewares
app.use(cors())
app.use(express.json())
app.use(body_parser.urlencoded)
// Routes
app.use("/users", users);
// Error Handlers
app.use(Error)

app.get('/', (req, res) => {
    res.json({message: "hello world"})
})

async function startServer() {
    try{
        await run();
        console.log("here")
        const dber = getDb()
        app.listen(process.env.PORT, () => {
            console.log(`Server running on PORT:${process.env.PORT}`)
        })
    }catch(err){
        throw err
    }
}

startServer();