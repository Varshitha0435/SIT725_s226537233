const mongoose = require('mongoose');
const Book = require('../models/bookModel');

const BOOK_FIELDS = ['id', 'title', 'author', 'year', 'genre', 'summary', 'price'];
const UPDATE_FIELDS = BOOK_FIELDS.filter((field) => field !== 'id');

function invalid(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

// Check the request before Mongoose can silently cast types or discard unknown keys.
// The Mongoose schema still enforces its own field rules when the record is saved.
function checkWriteBody(body, isUpdate) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw invalid('The request body must be a JSON object.');
  }

  if (isUpdate && Object.prototype.hasOwnProperty.call(body, 'id')) {
    throw invalid('Book ID cannot be changed during an update.');
  }

  const allowed = isUpdate ? UPDATE_FIELDS : BOOK_FIELDS;
  const unknown = Object.keys(body).filter((field) => !allowed.includes(field));
  if (unknown.length > 0) {
    throw invalid(`Unexpected field(s): ${unknown.join(', ')}. Only documented book fields are allowed.`);
  }

  // A PUT request supplies a complete replacement for the six editable fields.
  const missing = allowed.filter((field) => !Object.prototype.hasOwnProperty.call(body, field));
  if (missing.length > 0) {
    throw invalid(`Required field(s) missing: ${missing.join(', ')}.`);
  }

  for (const field of allowed) {
    const value = body[field];
    if (field === 'year') {
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw invalid('Publication year must be a number.');
      }
    } else if (field === 'price') {
      if (typeof value !== 'string') {
        throw invalid('Price must be given as a decimal string in AUD, such as "29.99".');
      }
    } else if (typeof value !== 'string') {
      throw invalid(`${field} must be a string.`);
    }
  }

  // Let the Mongoose Decimal128 type and schema validators validate the amount.
  return { ...body };
}

async function getAllBooks() {
  return Book.find({}).sort({ id: 1 });
}

async function getBookById(id) {
  return Book.findOne({ id });
}

async function createBook(body) {
  const safeBody = checkWriteBody(body, false);
  return Book.create(safeBody);
}

async function updateBook(id, body) {
  const safeBody = checkWriteBody(body, true);
  const book = await Book.findOne({ id });
  if (!book) return null;
  book.set(safeBody);
  await book.save(); // Executes all schema validators, including Decimal128.
  return book;
}

module.exports = { getAllBooks, getBookById, createBook, updateBook };
