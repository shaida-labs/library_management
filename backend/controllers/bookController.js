const Book = require("../models/books");
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const createBook = async (req, res) => {
  try {    
    const book = new Book(req.body);  
    const savedBook = await book.save();  
    res.status(201).json(savedBook);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// =============================
// UPDATE BOOK
// =============================
const updateBook = async (req, res) => {

  try {

    // Find book using MongoDB _id and update it
    const updatedBook = await Book.findByIdAndUpdate(

      req.params.id,

      req.body,

      {
        new: true,
        runValidators: true,
      }

    );

    // If book not found
    if (!updatedBook) {

      return res.status(404).json({

        message: "Book not found"

      });

    }

    // Return updated book
    res.status(200).json(updatedBook);

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};

// =============================
// DELETE BOOK
// =============================
const deleteBook = async (req, res) => {

  try {

    const deletedBook = await Book.findByIdAndDelete(

      req.params.id

    );

    if (!deletedBook) {

      return res.status(404).json({

        message: "Book not found"

      });

    }

    res.status(200).json({

      message: "Book deleted successfully"

    });

  }

  catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};






module.exports = {

  getBooks,

  createBook,

  updateBook,

  deleteBook

};