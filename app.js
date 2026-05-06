const express = require('express')
const routeBook = require('./src/Book/Routes/book.route')
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cors({origin: '*'}))

const port = 8000

app.use('/livro', routeBook)

app.listen(port, () => console.log(`Escutando na porta ${port}`))

