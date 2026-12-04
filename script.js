const myLibrary = [];
const bookDisplay = document.querySelector('main');
const template = document.querySelector('#book');
const newBookButton = document.querySelector('.new-book');
const dialog = document.querySelector('#new-book-dia');
const form = document.querySelector('.book-form');
const cancel = document.querySelector('#cancel-btn');

class Book {
  constructor(title, author, pages, status) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
    this.id = crypto.randomUUID();
  }
  toggleRead() {
    this.status = !this.status;
  }
}

function displayBooks() {
  bookDisplay.replaceChildren();
  for (const book of myLibrary) {
    const clone = document.importNode(template.content, true);
    const card = clone.firstElementChild;
    card.dataset.id = book.id;

    let content = clone.querySelectorAll('p');
    content[0].textContent = book.title;
    content[1].textContent = book.author;
    content[2].textContent = `${book.pages} pages`;
    const statusBtn = document.createElement('button');
    statusBtn.classList.add('status-btn');

    if (book.status === false) {
      statusBtn.classList.add('false');
      statusBtn.textContent = 'Not read';
    } else {
      statusBtn.classList.add('true');
      statusBtn.textContent = 'Read';
    }
    content[3].appendChild(statusBtn);
    bookDisplay.appendChild(clone);
  }
}
function addBookToLibrary(title, author, pages, status) {
  const book = new Book(title, author, pages, status);
  myLibrary.push(book);
  displayBooks();
}

newBookButton.addEventListener('click', () => {
  dialog.showModal();
});

cancel.addEventListener('click', () => {
  dialog.close();
});

form.addEventListener('submit', e => {
  const formData = new FormData(form);
  const title = formData.get('title');
  const author = formData.get('author');
  const pages = formData.get('pages');
  const status = formData.has('status');
  addBookToLibrary(title, author, pages, status);
  form.reset();
});

bookDisplay.addEventListener('click', e => {
  const removeBtn = e.target.closest('.remove-book');
  if (removeBtn) {
    const card = removeBtn.closest('.book-card');
    if (!card) return;
    const bookId = card.dataset.id;
    const bookIndex = myLibrary.findIndex(book => book.id === bookId);
    if (bookIndex !== -1) {
      myLibrary.splice(bookIndex, 1);
      displayBooks();
    }

    return;
  }

  const statusBtn = e.target.closest('.status-btn');
  if (statusBtn) {
    const card = statusBtn.closest('.book-card');
    if (!card) return;
    const book = myLibrary.find(b => b.id === card.dataset.id);
    if (book) {
      book.toggleRead();
      displayBooks();
    }
  }
});
