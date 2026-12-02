# SIT725 Task 5.1P: Books Catalogue

This small Node.js and Express application uses the MVC structure from the Week 5 practical. The book records are stored in `services/books.service.js`, not in a database.

## Run the application

1. Open the `5.1P` folder in VS Code.
2. Open **Terminal > New Terminal**.
3. Run `npm install` once to install Express.
4. Run `npm start` to start the server.
5. Open `http://localhost:3000` in your browser.

Keep the terminal open while using the application. Press **Ctrl+C** to stop the server.

## Check the API

- `http://localhost:3000/api/books` - returns all five books.
- `http://localhost:3000/api/books/b1` - returns The Three-Body Problem.
- `http://localhost:3000/api/books/b5` - returns Small Gods.
- `http://localhost:3000/api/books/not-found` - shows a 404 response.

## What each file does

- `server.js`: starts Express, serves the webpage and mounts `/api/books`.
- `routes/books.routes.js`: maps the two GET routes to controller functions. No business logic is inside the route file.
- `controllers/index.js`: makes the controller available through a single import.
- `controllers/books.controller.js`: gets the books from the service and sends JSON responses.
- `services/books.service.js`: contains the exact five books from the task sheet and the two data lookup functions.
- `public/index.html`: calls `/api/books` as the webpage loads and displays each title and author.
- `public/style.css`: simple page styling using plain CSS.

## Submission

Once the application works on your own computer, add this folder to your SIT725 repository and push it to GitHub. Prepare a PDF containing your repository link and real screenshots of the running app, the API responses and (if useful) the project structure in VS Code. Follow your Task 1.1P GitHub guidelines.

This is Task 5.1P only. MongoDB belongs to Task 5.2C.
