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

function validateRequired(input) {
  if (input.validity.valueMissing) {
    return 'Can not be empty';
  }
  return '';
}

const validators = {
  title: validateRequired,
  author: validateRequired,
  pages: validateRequired,
};

function renderError(field, errorMessage) {
  const errorSpan = field.nextElementSibling;
  errorSpan.textContent = errorMessage;

  if (errorMessage) {
    field.classList.add('invalid');
    field.classList.remove('valid');
  } else {
    field.classList.add('valid');
    field.classList.remove('invalid');
  }
}

function validateField(field) {
  const validatorFn = validators[field.name];
  if (!validatorFn) {
    return true;
  }

  const errorMessage = validatorFn(field);
  renderError(field, errorMessage);

  return errorMessage === '';
}

function resetFormState() {
  form.reset();

  Object.keys(validators).forEach((name) => {
    const field = form.elements[name];
    field.classList.remove('valid', 'invalid');
    delete field.dataset.touched;

    const errorSpan = field.nextElementSibling;
    if (errorSpan) {
      errorSpan.textContent = '';
    }
  });
}

function handleValidSubmit() {
  const formData = new FormData(form);
  const title = formData.get('title');
  const author = formData.get('author');
  const pages = formData.get('pages');
  const status = formData.has('status');
  addBookToLibrary(title, author, pages, status);
  resetFormState();
}

newBookButton.addEventListener('click', () => {
  dialog.showModal();
});

cancel.addEventListener('click', () => {
  resetFormState();
  dialog.close();
});

bookDisplay.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('.remove-book');
  if (removeBtn) {
    const card = removeBtn.closest('.book-card');
    if (!card) return;
    const bookId = card.dataset.id;
    const bookIndex = myLibrary.findIndex((book) => book.id === bookId);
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
    const book = myLibrary.find((b) => b.id === card.dataset.id);
    if (book) {
      book.toggleRead();
      displayBooks();
    }
  }
});

dialog.addEventListener('close', () => {
  resetFormState();
  dialog.close();
});

form.addEventListener('focusout', (e) => {
  validateField(e.target);
});

form.addEventListener('submit', (e) => {
  const fields = Object.keys(validators).map((name) => form.elements[name]);
  fields.forEach((field) => {
    field.dataset.touched = 'true';
  });

  const isFormValid = fields
    .map((field) => validateField(field))
    .every((isValid) => isValid === true);

  if (!isFormValid) {
    e.preventDefault();

    const firstInvalidField = fields.find((field) =>
      field.classList.contains('invalid')
    );
    firstInvalidField?.focus();
    return;
  }

  handleValidSubmit();
});
