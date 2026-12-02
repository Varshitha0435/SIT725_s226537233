const mongoose = require('mongoose');
const Book = require('../models/bookModel');

// Use the same database name as server.js.
const MONGO_URI = 'mongodb://127.0.0.1:27017/sit725_books_5_2c';
const money = (amount) => mongoose.Types.Decimal128.fromString(amount);

// These are the five records from SIT725 5.1P, with prices from the 5.2C task screenshot.
// Sample records belong only in this seed script, not in the running application.
const books = [
  {
    id: 'b1',
    title: 'The Three-Body Problem',
    author: 'Liu Cixin',
    year: 2008,
    genre: 'Science Fiction',
    summary: "The Three-Body Problem is the first novel in the Remembrance of Earth's Past trilogy. The series portrays a fictional past, present, and future wherein Earth encounters an alien civilization from a nearby system of three Sun-like stars orbiting one another, a representative example of the three-body problem in orbital mechanics.",
    price: money('29.99')
  },
  {
    id: 'b2',
    title: 'Jane Eyre',
    author: 'Charlotte Brontë',
    year: 1847,
    genre: 'Classic',
    summary: 'An orphaned governess confronts class, morality, and love at Thornfield Hall, uncovering Mr. Rochester’s secret and forging her own independence.',
    price: money('22.00')
  },
  {
    id: 'b3',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    year: 1813,
    genre: 'Classic',
    summary: 'Elizabeth Bennet and Mr. Darcy navigate pride, misjudgement, and social expectations in a sharp study of manners and marriage.',
    price: money('22.00')
  },
  {
    id: 'b4',
    title: 'The English Patient',
    author: 'Michael Ondaatje',
    year: 1992,
    genre: 'Historical Fiction',
    summary: 'In a ruined Italian villa at the end of WWII, four strangers with intersecting pasts confront memory, identity, and loss.',
    price: money('25.39')
  },
  {
    id: 'b5',
    title: 'Small Gods',
    author: 'Terry Pratchett',
    year: 1992,
    genre: 'Fantasy',
    summary: 'In Omnia, the god Om returns as a tortoise, and novice Brutha must confront dogma, empire, and the nature of belief.',
    price: money('31.99')
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    // Re-running the script replaces the five seed records rather than creating duplicates.
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log(`Seeded ${books.length} books into sit725_books_5_2c.`);
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
