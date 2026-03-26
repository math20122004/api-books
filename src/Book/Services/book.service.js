const fs = require('fs')

function getAllBooks() {
    return JSON.parse(fs.readFileSync('books.json'))
}

function getBook(id) {
    const books =  JSON.parse(fs.readFileSync('books.json'))

    const book = books.filter(b => b.id === id)

    return book 
}

function insertBook(data) {
    const dataNow = getAllBooks()

    fs.writeFileSync('books.json', JSON.stringify([...dataNow, { id: data.id, nome: data.nome }]))

    return 'Created Sucess!'
}

function updateBook(modification, id) {
    let dataNow = getAllBooks()

    const indice = dataNow.findIndex(d => d.id === id)

    const contentUpdate = { ...dataNow[indice], ...modification }
    // Cria um objeto com o livro com índice informado, depois ele pega os dados para modificar, mas ele faz a comparação.
    // EX: ...dataNow[indice] -> { id: 1, nome: "Livro 1"} || ...modification -> { nome: "Livro legal"}
    // Ele vê que já tem a chave chamado nome (Livro 1) e atualiza com o seguno objeto (Livro legal).
    // Se não tivesse ele adicionaria.

    dataNow[indice] = contentUpdate

    fs.writeFileSync('books.json', JSON.stringify(dataNow))
}

function deleteById(id) {
    const books = getAllBooks()

    const booksNew = books.filter( b => b.id !== id )
    fs.writeFileSync("books.json", JSON.stringify(booksNew))
}


module.exports = {
    getAllBooks,
    getBook,
    insertBook,
    updateBook,
    deleteById
}