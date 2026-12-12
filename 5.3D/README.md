# SIT725 Task 5.3D: Books Catalogue Validation and Safe Writes

**Student ID:** s226537233

This is my Task 5.2C Books Catalogue extended with server-side validation and safe create/update requests. It uses Node.js, Express, Mongoose, MongoDB, and plain HTML/CSS/JavaScript. The original five 5.1P books and their AUD prices stay in the same MongoDB database.

## Run the project

1. Open the `5.3D` folder in VS Code (after cloning this repository, if needed).
2. Ensure Node.js 18+ and local MongoDB are installed and MongoDB is running on port `27017`.
3. In the `5.3D` terminal, run `npm install` (or `npm.cmd install` in PowerShell).
4. To load the original five books, run `npm run seed` (or `npm.cmd run seed`). **This seed command replaces all records in the assignment database**, so use it only when you want to reset its contents.
5. Run `npm start` (or `npm.cmd start`).
6. Visit `http://localhost:3000`, click **Get all books**, and select a title to see its details.

The MongoDB URI in both `server.js` and `scripts/seed.js` is `mongodb://127.0.0.1:27017/sit725_books_5_2c`.

## API endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | `/api/books` | Returns all book records (`200`). |
| GET | `/api/books/:id` | Returns one book (`200`) or `404` if missing. |
| POST | `/api/books` | Creates a valid book (`201`); returns `409` for a duplicate ID or `400` for invalid input. |
| PUT | `/api/books/:id` | Updates an existing book (`200`); returns `404` if missing or `400` for invalid input. |
| GET | `/api/integrity-check42` | Returns `204 No Content` with no response body. |

Successful POST and PUT responses contain `statusCode`, `data` (the book JSON), and `message`. Validation failures return `statusCode: 400` and a clear `message`, with an `errors` array for schema validation failures.

For POST, supply all seven fields (`id`, `title`, `author`, `year`, `genre`, `summary`, `price`). For PUT, supply **all six editable fields** and put the existing ID in the URL. Do not include `id` in a PUT body. The price must be supplied as a decimal **string**, for example `"29.99"`; it is stored in MongoDB as Decimal128. Unexpected fields are rejected on both write routes.

## Server-side validation rules

| Field | Rule |
| --- | --- |
| `id` | Required unique string; `b` followed by digits; immutable after creation. |
| `title` | Required trimmed string; 2 to 150 characters. |
| `author` | Required trimmed string; 2 to 100 characters. |
| `year` | Required whole number from 1450 to the current year. |
| `genre` | Required trimmed string; 3 to 60 characters. |
| `summary` | Required trimmed string; 20 to 1000 characters. |
| `price` | Required positive Decimal128 AUD value with at most two decimal places; sent in writes as a string. |

The schema applies validation when a record is saved. The service also checks JSON types and permitted fields before Mongoose can silently convert input or discard unknown fields. Routes contain no business logic.

## Automated validation tests

Keep the server running, then open a second terminal inside `5.3D` and execute:

```bash
node validation-tests.js
```

The script is based on the mandatory SIT725 template, preserves its required logging structure, and includes 71 tests covering successful writes, invalid create/update requests, types, required fields, boundaries, lengths, future years, unknown fields, ID immutability, GET routes, and the integrity-check endpoint. A successful run ends with `SUMMARY|pass=Y|failed=0|total=71` and a `COVERAGE|...` line. The actual result depends on the running server.

**Note:** The tests create and update extra test records in the same assignment database. To return to the original five books afterward, run `npm run seed` again (this deletes the test records and reseeds the original collection).

## MVC files

- `server.js`: Express configuration, MongoDB connection, and the separate integrity endpoint.
- `routes/books.routes.js`: mapping for the two GET and two safe-write book endpoints.
- `controllers/books.controller.js`: API responses and HTTP status codes.
- `controllers/index.js`: controller export.
- `services/books.service.js`: MongoDB queries and allowed-field/type checks for POST and PUT.
- `models/bookModel.js`: Mongoose schema and per-field validators, including Decimal128 price.
- `scripts/seed.js`: original five book records only; seeds the assignment database.
- `public/`: simple client with vanilla HTML/CSS/JavaScript and the student ID banner.
- `validation-tests.js`: executable validation evidence based on the supplied template.

Do not commit `node_modules`; the project dependencies are listed in `package.json` and `package-lock.json`.
