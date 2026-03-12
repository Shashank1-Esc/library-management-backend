const express = require("express")
const router = express.Router()

const {
addBook,
getBooks,
getBookById,
updateBook,
deleteBook,
searchBook
} = require("../controllers/bookController")

// Add Book
router.post("/books", addBook)

// Get All Books
router.get("/books", getBooks)

// Search Book
router.get("/books/search", searchBook)

// Get Book By ID
router.get("/books/:id", getBookById)

// Update Book
router.put("/books/:id", updateBook)

// Delete Book
router.delete("/books/:id", deleteBook)


module.exports = router