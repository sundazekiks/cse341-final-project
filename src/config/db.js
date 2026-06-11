
const { MongoClient, ServerApiVersion} = require('mongodb');
const {config} = require("dotenv")
config();

// Create a MongoClient with a MongoClientOptions object to set the Stable API version


const client = new MongoClient(process.env.MONGO_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let db;


async function run() {
    try{
    console.log("connecting")
    await client.connect()
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
    db = client.db("finalProject")
    }
    catch(err) {
        throw err;
    }
}

function getDb() {
    if (!db) {
        return null;
    }
    return db;
}

module.exports = {run, getDb}