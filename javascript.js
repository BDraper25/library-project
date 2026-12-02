const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;

    this.id = crypto.randomUUID();
};

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
};

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);

addBookToLibrary("1984", "George Orwell", 328, true);

addBookToLibrary("Dune", "Frank Herbert", 412, false);

const libraryContainer = document.querySelector("#library-container");
const bookCard = document.createElement("div");
bookCard.classList.add("book-card");

function displayBooks () {
    myLibrary.forEach(function(book) {
        console.log(book.title)
    })
};

displayBooks();

