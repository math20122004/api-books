const { getAllBooks, insertBook, getBook, updateBook, deleteById } = require("../Services/book.service")

function getBooks(req, res) {
    try {
        res.send(getAllBooks())
    } catch(error) {
        res.status(500).send(error.message)
    }
}

function getBookById(req, res) {
    try {
        if(req.params.id && Number(req.params.id)) {
            const book = getBook(req.params.id)
            res.send(book)
        } else {
            res.status(422).send('Param is not number or not exists.')
        }
        
    } catch(error) {
        res.status(500).send(error.message)
    }
}

function postBook(req, res) {
    try{
        if(req.body.nome) {
            const response = insertBook(req.body)
    
            res.status(201).send(response)
        } else {
            res.status(422).send('Nome is obrigatory.')
        }
    } catch(error) {
        res.status(500).send(error.message)
    }
}

function pacthBook(req, res) {
    try{
        if(req.params.id && Number(req.params.id)) {
            const response = updateBook(req.body, req.params.id)

            res.status(200).send(response)
        } else {
            res.status(422).send('Param is not number or not exists.')
        }
    } catch(error) {
        res.status(500).send(error.message)
    }
}

function deleteBook(req, res) {
    try{
        if(req.params.id && Number(req.params.id)) {
            const response = deleteById(req.params.id)

            res.status(200).send(response)
        } else {
            res.status(422).send('Param is not number or not exists.')
        }
    } catch(error) {
        res.status(500).send(error.message)
    }
}



module.exports = {
    getBooks,
    getBookById,
    postBook,
    pacthBook,
    deleteBook
}