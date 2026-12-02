const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;

    this.id = crypto.randomUUID();
};

Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
};

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);

addBookToLibrary("1984", "George Orwell", 328, true);

addBookToLibrary("Dune", "Frank Herbert", 412, false);

const libraryContainer = document.querySelector("#library-container");

function displayBooks () {
    libraryContainer.innerHTML = "";

    myLibrary.forEach(function(book) {
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");
        bookCard.dataset.bookId = book.id;
        bookCard.textContent = `${book.title} by ${book.author}, ${book.pages} pages, ${book.read ? "already read" : "not read yet"}`;

        const readButton = document.createElement("button");
        readButton.textContent = book.read ? "Mark as Unread" : "Mark as Read";
        readButton.classList.add("read-book-btn");
        bookCard.appendChild(readButton);

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("remove-book-btn");
        bookCard.appendChild(removeButton);

        libraryContainer.appendChild(bookCard);
    })
};

displayBooks();

libraryContainer.addEventListener("click", function(event) {
    if (event.target.matches(".remove-book-btn")) {

        const bookCard = event.target.closest(".book-card");

        const bookId = bookCard.dataset.bookId;

        const bookIndex = myLibrary.findIndex(function(book) {
            return book.id === bookId;
        });

        myLibrary.splice(bookIndex, 1);

        displayBooks();
    };

    if (event.target.matches(".read-book-btn")) {
        const bookCard = event.target.closest(".book-card");
        const bookId = bookCard.dataset.bookId;

        const book = myLibrary.find(function(book) {
            return book.id === bookId;
        });

        book.toggleRead();

        displayBooks();
    };
});

const newBookButton = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");
const newBookForm = document.querySelector("#book-form");
const cancelBtn = document.querySelector("#cancel-btn");

newBookButton.addEventListener("click", function() {
    bookDialog.showModal();
});

cancelBtn.addEventListener("click", function() {
    bookDialog.close();
});

newBookForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = new FormData(newBookForm);

    const title = formData.get("title");
    const author = formData.get("author");
    const pages = Number(formData.get("pages"));
    const read = formData.has("read");

    addBookToLibrary(title, author, pages, read);

    displayBooks();

    bookDialog.close();

    newBookForm.reset();
});