// Import Mongoose package
const mongoose = require("mongoose");

// Create Book Schema (Blueprint for Book Collection)
const bookSchema = new mongoose.Schema(

  {
    // Book Title
    title: {
      type: String,
      required: true,
      trim: true
    },

    // Book Author
    author: {
      type: String,
      required: true,
      trim: true
    },

    // Book Category
    category: {
      type: String,
      required: true,
      trim: true
    },

    // Total Number of Copies
    totalCopies: {
      type: Number,
      required: true,
      min: 1
    },

    // Available Copies
    availableCopies: {
      type: Number,
      required: true,
      min: 0
    }
  },

  // Automatically create createdAt and updatedAt fields
  {
    timestamps: true
  }

);

// Create Book Model
const Book = mongoose.model("Book", bookSchema);

// Export Book Model
module.exports = Book;