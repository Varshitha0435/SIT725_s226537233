const booksService = require('../services/books.service');

function sendWriteError(error, res, next) {
  // MongoDB uses error 11000 when a unique field, such as book id, is duplicated.
  if (error.code === 11000) {
    return res.status(409).json({
      statusCode: 409,
      message: 'A book with this ID already exists.'
    });
  }

  // A Mongoose validation error may contain several field-specific messages.
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((fieldError) => fieldError.message);
    return res.status(400).json({
      statusCode: 400,
      message: 'Book validation failed.',
      errors: messages
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      statusCode: 400,
      message: `Invalid value for ${error.path}.`
    });
  }

  // The service checks field names and input types before attempting a write.
  if (error.statusCode === 400) {
    return res.status(400).json({
      statusCode: 400,
      message: error.message
    });
  }

  return next(error);
}

async function getAllBooks(req, res, next) {
  try {
    const books = await booksService.getAllBooks();
    return res.status(200).json({
      statusCode: 200,
      data: books,
      message: 'Books retrieved successfully.'
    });
  } catch (error) {
    return next(error);
  }
}

async function getBookById(req, res, next) {
  try {
    const book = await booksService.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ statusCode: 404, message: 'Book not found.' });
    }
    return res.status(200).json({
      statusCode: 200,
      data: book,
      message: 'Book retrieved successfully.'
    });
  } catch (error) {
    return next(error);
  }
}

async function createBook(req, res, next) {
  try {
    const created = await booksService.createBook(req.body);
    return res.status(201).json({
      statusCode: 201,
      data: created,
      message: 'Book created successfully.'
    });
  } catch (error) {
    return sendWriteError(error, res, next);
  }
}

async function updateBook(req, res, next) {
  try {
    const updated = await booksService.updateBook(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ statusCode: 404, message: 'Book not found.' });
    }
    return res.status(200).json({
      statusCode: 200,
      data: updated,
      message: 'Book updated successfully.'
    });
  } catch (error) {
    return sendWriteError(error, res, next);
  }
}

module.exports = { getAllBooks, getBookById, createBook, updateBook };
