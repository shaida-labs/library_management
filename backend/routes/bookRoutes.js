const express = require("express");

const router = express.Router();

const {

    getBooks,

    createBook,

    updateBook,

    deleteBook

} = require("../controllers/bookController");

// GET all books
router.get("/", getBooks);

// POST new book
router.post("/", createBook);

// Update an existing book
router.put("/:id", updateBook);

// Delete a book
router.delete("/:id", deleteBook);

module.exports = router;