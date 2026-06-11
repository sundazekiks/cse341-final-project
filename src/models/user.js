// this return an object for the mongodb document
function User({firstName, lastName, email, username, hashed_password }) {
    const date = new Date()
    return{
        firstName,
        lastName,
        email,
        username,
        hashed_password,
        created_At: date,
    }
}

module.exports = {User}