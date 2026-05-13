const fs = require('fs')

function getAllFavorites() {
    return JSON.parse(fs.readFileSync('favorites.json'))
}

function insertFavorite(id) {
    const books =  JSON.parse(fs.readFileSync('books.json'))
    const favorites = getAllFavorites()

    const bookInserted = books.find( l => l.id === id)
    
    console.log('BookInsert:', bookInserted);
    

    fs.writeFileSync('favorites.json', JSON.stringify([...favorites, bookInserted]))

    return 'Created Sucess!'
}

function deleteFavoriteById(id) {
    const favorites = getAllFavorites()

    const favoritesNew = favorites.filter( b => b.id !== id )
    
    fs.writeFileSync("favorites.json", JSON.stringify(favoritesNew))
}


module.exports = {
    getAllFavorites,
    deleteFavoriteById,
    insertFavorite
}