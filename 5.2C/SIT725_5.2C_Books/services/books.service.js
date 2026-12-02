const Book = require('../models/bookModel');

async function getAllBooks() {
  return Book.find({}).sort({ id: 1 });
}

async function getBookById(id) {
  return Book.findOne({ id });
}

module.exports = { getAllBooks, getBookById };
