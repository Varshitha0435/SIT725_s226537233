const booksService = require('../services/books.service');

async function getAllBooks(req, res, next) {
  try {
    const books = await booksService.getAllBooks();
    res.status(200).json({ statusCode: 200, data: books, message: 'Books retrieved successfully.' });
  } catch (error) {
    next(error);
  }
}

async function getBookById(req, res, next) {
  try {
    const book = await booksService.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ statusCode: 404, message: 'Book not found.' });
    }
    res.status(200).json({ statusCode: 200, data: book, message: 'Book retrieved successfully.' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAllBooks, getBookById };
