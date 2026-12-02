const myLibrary = [];
const bookDisplay = document.querySelector('main');
const template = document.querySelector('#book');
const newBookButton = document.querySelector('.new-book');
const dialog = document.querySelector('#new-book-dia');
const form = document.querySelector('.book-form');
const cancel = document.querySelector('#cancel-btn');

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
  content[2].textContent = `${book.pages} pages`;
  const statusBtn = document.createElement('button');
  statusBtn.classList.add('status-btn');

  if (book.status === false) {
    statusBtn.classList.add('false');
    statusBtn.textContent = 'Not read';
    content[3].appendChild(statusBtn);
  } else {
    statusBtn.classList.add('true');
    statusBtn.textContent = 'Read';
    content[3].appendChild(statusBtn);
  }
  bookDisplay.appendChild(clone);
}

function addBookToLibrary(title, author, pages, status) {
  const book = new Book(title, author, pages, status);
  myLibrary.push(book);
  updatePage(book);
}

function toggleClass(button) {
  if (button.classList.contains('false')) {
    button.classList.replace('false', 'true');
    button.textContent = 'Read';
  } else {
    button.classList.replace('true', 'false');
    button.textContent = 'Not read';
  }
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
  if (e.target.classList.contains('remove-book')) {
    const card = e.target.closest('.book-card');
    const bookId = card.dataset.id;
    const bookIndex = myLibrary.findIndex(book => book.id === bookId);
    if (bookIndex !== -1) {
      myLibrary.splice(bookIndex, 1);
    }
    card.remove();
  }
  if (e.target.classList.contains('status-btn')) {
    const button = e.target.closest('.status-btn');

    toggleClass(button);
  }
  const card = e.target.closest('.book-card');
  const book = myLibrary.find(b => b.id === card.dataset.id);
  if (book) {
    book.status = !book.status;
  }
});
