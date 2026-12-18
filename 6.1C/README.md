# SIT725 Week 6: Book Budget Checker

This is a small **Option B** project for Task 6.1C. It uses my earlier Books Catalogue theme, but is an independent Express application focused on testing.

## What it does

- **REST API:** `GET /api/books` lists five sample books. Add `?maxPrice=22` to show only books within that budget. A negative or invalid budget returns HTTP 400.
- **Calculation function:** `calculateBookTotal(price, quantity)` calculates the cost of multiple copies, with checks for invalid price and quantity.

## Folder structure

```text
app.js                       Express routes (importable by tests)
server.js                    Starts the server on port 3000
src/books.js                 Small example book list
src/calculateBookTotal.js    Calculation function
test/books-api.test.js       REST API tests
test/book-total.test.js      Calculation tests
package.json                 Dependencies and npm scripts
```

## Requirements

Install Node.js 18 or newer.

## Run it (Windows PowerShell)

```powershell
npm.cmd install
npm.cmd test
```

The command `npm test` is equivalent to `npm.cmd test` on Windows systems without PowerShell script restrictions. The tests use Mocha, Chai and Supertest, and **do not need a separate running server**.

To view the API manually:

```powershell
npm.cmd start
```

Then visit `http://localhost:3000/api/books` or `http://localhost:3000/api/books?maxPrice=22`.

## Test coverage

Eleven tests in total:
- API: valid full list, valid budget filter, invalid letters, invalid negative budget, boundary at zero.
- Calculation: valid total, decimal total, free book, zero quantity, negative price, fractional quantity.

## Evidence for OnTrack

After successfully running the project on your computer, capture:
1. Terminal showing the real `npm.cmd test` results.
2. VS Code Explorer showing the `test` folder and at least one open test file.
3. Optionally, browser showing the running API.

Add these screenshots and the real GitHub repository link to the Word report, export it to PDF and upload to OnTrack. Do not submit the report with screenshot or link placeholders still present.
