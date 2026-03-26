const { Router } = require('express')
const { getBooks, postBook, getBookById, pacthBook, deleteBook } = require('../Controllers/book.controller')

const router = Router()

router.get('/', getBooks)
router.get('/:id', getBookById)

router.post('/', postBook)

router.patch('/:id', pacthBook)

router.delete('/:id', deleteBook)

module.exports = router