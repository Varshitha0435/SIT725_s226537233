# SIT725 5.2C: Books Catalogue (MVC + MongoDB)

This builds on my SIT725 5.1P Books Catalogue. The five original book records are now stored in MongoDB, with an AUD price stored as Decimal128. The browser only reads books through the two Express GET routes.

## Setup in VS Code

1. Install Node.js and a local MongoDB Community Server if they are not installed already.
2. Clone the SIT725 GitHub repository if it is not already on your computer. Open the **5.2C** folder in VS Code (File > Open Folder).
3. Make sure the local MongoDB service is running on port `27017`.
4. In the VS Code terminal, run `npm install`.
5. Run `npm run seed` once. This inserts the five books. Re-running this command **replaces** the existing books in this assignment database.
6. Run `npm start`.
7. Open `http://localhost:3000` and select **Get all books**. Click a book to see its details.

PowerShell alternative: If your machine blocks the `npm` PowerShell script, use `npm.cmd install`, `npm.cmd run seed`, and `npm.cmd start`.

## API checks

- `http://localhost:3000/api/books` shows the five books.
- `http://localhost:3000/api/books/b1` shows the first book.
- `http://localhost:3000/api/books/unknown` returns a 404 JSON response.

Only these routes are defined in `routes/books.routes.js`: `GET /api/books` and `GET /api/books/:id`.

## Files

- `server.js`: connects to local MongoDB, starts Express, and serves the public page.
- `models/bookModel.js`: Mongoose schema, including Decimal128 price.
- `services/books.service.js`: reads books from MongoDB, with no hardcoded catalogue array.
- `controllers/books.controller.js`: calls the service and returns status codes and JSON.
- `controllers/index.js`: exports the controller.
- `routes/books.routes.js`: maps the two GET routes to the controller.
- `scripts/seed.js`: the only file containing the five sample book records.
- `public/`: plain HTML, CSS and JavaScript for the catalogue and detail view.

## Submission evidence

After running the application, capture screenshots of the VS Code server terminal, the initial page, the five-book list, the selected book details and the JSON API responses. Push the source code to the SIT725 GitHub repository (exclude `node_modules`). Include your GitHub repo link and screenshots in a PDF for OnTrack. Confirm your repo can be cloned and that the README steps work.
