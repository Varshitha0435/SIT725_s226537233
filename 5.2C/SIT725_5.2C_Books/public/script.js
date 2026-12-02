const loadButton = document.getElementById('loadBooks');
const statusText = document.getElementById('status');
const listSection = document.getElementById('bookListSection');
const bookList = document.getElementById('bookList');
const detailsSection = document.getElementById('bookDetails');
const detailsList = document.getElementById('detailsList');

function priceText(price) {
  // Mongoose schema getter returns a decimal string; handle Decimal128 JSON as well.
  const value = price && typeof price === 'object' ? price.$numberDecimal : price;
  return `${Number(value).toFixed(2)} AUD`;
}

async function getJSON(url) {
  const response = await fetch(url);
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || `Request failed (${response.status})`);
  return result.data;
}

async function showAllBooks() {
  statusText.textContent = 'Loading books...';
  loadButton.disabled = true;
  bookList.replaceChildren();
  listSection.hidden = true;
  detailsSection.hidden = true;

  try {
    const books = await getJSON('/api/books');
    for (const book of books) {
      const item = document.createElement('li');
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'bookLink';
      link.textContent = `${book.title} ${priceText(book.price)}`;
      link.addEventListener('click', () => showBookDetails(book.id));
      item.appendChild(link);
      bookList.appendChild(item);
    }
    listSection.hidden = false;
    statusText.textContent = books.length ? '' : 'No books found in the database.';
  } catch (error) {
    statusText.textContent = `Could not load books: ${error.message}`;
  } finally {
    loadButton.disabled = false;
  }
}

async function showBookDetails(bookId) {
  statusText.textContent = 'Loading book details...';
  detailsSection.hidden = true;
  detailsList.replaceChildren();

  try {
    const book = await getJSON(`/api/books/${encodeURIComponent(bookId)}`);
    const fields = [
      ['Title', book.title],
      ['Author', book.author],
      ['Year', book.year],
      ['Genre', book.genre],
      ['Summary', book.summary],
      ['Price (AUD)', priceText(book.price)]
    ];
    for (const [label, value] of fields) {
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label + ':';
      description.textContent = String(value);
      detailsList.append(term, description);
    }
    detailsSection.hidden = false;
    statusText.textContent = '';
  } catch (error) {
    statusText.textContent = `Could not load book details: ${error.message}`;
  }
}

loadButton.addEventListener('click', showAllBooks);
