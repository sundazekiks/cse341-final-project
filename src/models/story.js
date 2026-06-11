
function story({title, content, ownerId}) {
    return {
        title,
        content, 
        created_At: new Date(),
        ownerId
    }
}
module.exports = story;