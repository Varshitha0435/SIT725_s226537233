const express = require('express');
const router = express.Router();
const Controllers = require('../controllers');

// Routes only connect an endpoint to its controller.
router.get('/', Controllers.booksController.getAllBooks);
router.get('/:id', Controllers.booksController.getBookById);

module.exports = router;
