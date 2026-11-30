const myLibrary = [];
const bookDisplay = document.querySelector('main');
const template = document.querySelector('#book');

function Book(title, author, pages, status) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
  this.id = crypto.randomUUID();
}

function updatePage(book) {
  const clone = document.importNode(template.content, true);
  const card = clone.firstElementChild;
  card.dataset.id = book.id;

  let content = clone.querySelectorAll('p');
  content[0].textContent = book.title;
  content[1].textContent = book.author;
  content[2].textContent = book.pages;
  content[3].textContent = book.status;
  bookDisplay.appendChild(clone);
}

function addBookToLibrary(title, author, pages, status) {
  const book = new Book(title, author, pages, status);
  myLibrary.push(book);
  updatePage(book);
}
