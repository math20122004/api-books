const { getAllFavorites, insertFavorite, deleteFavoriteById } = require("../Services/favorites.service")

function getFavorites(req, res) {
    try {
        res.send(getAllFavorites())
    } catch(error) {
        res.status(500).send(error.message)
    }
}

function postFavorite(req, res) {
    try{
        const response = insertFavorite(req.params.id)

        res.status(201).send(response)
    } catch(error) {
        res.status(500).send(error.message)
    }
}

function deleteFavorite(req, res) {
    try{
        if(req.params.id && Number(req.params.id)) {
            const response = deleteFavoriteById(req.params.id)

            res.status(200).send(response)
        } else {
            res.status(422).send('Param is not number or not exists.')
        }
    } catch(error) {
        res.status(500).send(error.message)
    }
}

module.exports = {
    getFavorites,
    postFavorite,
    deleteFavorite
}