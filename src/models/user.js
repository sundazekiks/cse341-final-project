// this return an object for the mongodb document
function User({firstName, lastName, email, username, password }) {
    const date = new Date()
    return{
        firstName,
        lastName,
        email,
        username,
        password,
        created_At: date.getDate()
    }
} 

module.exports = {User}