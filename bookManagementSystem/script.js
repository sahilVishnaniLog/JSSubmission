class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isAvailable = true; // A book is available by default
  }

  displayDetails() {
    console.log(
      `Title: ${this.title}, Author: ${this.author}, ISBN: ${this.isbn}`
    );
  }

  checkAvailability() {
    const status = this.isAvailable ? "Available" : "Borrowed";
    console.log(`Status for "${this.title}": ${status}`);
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  findBookByIsbn(isbn) {
    return this.books.find((book) => book.isbn === isbn);
  }

  addBook(book) {
    if (book instanceof Book) {
      this.books.push(book);
      console.log(`✅ Added "${book.title}" to the library.`);
    } else {
      console.error("Error: You can only add instances of the Book class.");
    }
  }

  removeBook(isbn) {
    const initialCount = this.books.length;
    this.books = this.books.filter((book) => book.isbn !== isbn);

    if (this.books.length < initialCount) {
      console.log(`🗑️ Removed book with ISBN: ${isbn}.`);
    } else {
      console.log(`⚠️ No book found with ISBN: ${isbn}.`);
    }
  }

  search(query) {
    const lowerCaseQuery = query.toLowerCase();
    const results = this.books.filter(
      (book) =>
        book.title.toLowerCase().includes(lowerCaseQuery) ||
        book.author.toLowerCase().includes(lowerCaseQuery)
    );
    console.log(`🔍 Found ${results.length} result(s) for "${query}":`);
    results.forEach((book) => book.displayDetails());
    return results;
  }

  borrowBook(isbn) {
    const book = this.findBookByIsbn(isbn);
    if (!book) {
      console.log(`⚠️ Borrow failed: No book found with ISBN ${isbn}.`);
      return;
    }

    if (book.isAvailable) {
      book.isAvailable = false;
      console.log(`👍 Successfully borrowed "${book.title}".`);
    } else {
      console.log(`🚫 Sorry, "${book.title}" is already borrowed.`);
    }
  }

  returnBook(isbn) {
    const book = this.findBookByIsbn(isbn);
    if (!book) {
      console.log(`⚠️ Return failed: No book found with ISBN ${isbn}.`);
      return;
    }

    if (!book.isAvailable) {
      book.isAvailable = true;
      console.log(`😊 Thank you for returning "${book.title}".`);
    } else {
      console.log(`🤔 "${book.title}" was already in the library.`);
    }
  }
}

// --- USAGE EXAMPLE ---

//Create a new library instance
const cityLibrary = new Library();

//Create book instances
const book1 = new Book("The Hobbit", "J.R.R. Tolkien", "978-0-345-33968-3");
const book2 = new Book("1984", "George Orwell", "978-0-452-28423-4");
const book3 = new Book("The Martian", "Andy Weir", "978-0-8041-3902-1");

//Add books to the library
cityLibrary.addBook(book1);
cityLibrary.addBook(book2);
cityLibrary.addBook(book3);
console.log("\n-----------------------------------\n");

//Check book details and initial availability
book1.displayDetails();
book1.checkAvailability();
console.log("\n-----------------------------------\n");

//Borrow a book and check its status again
cityLibrary.borrowBook("978-0-345-33968-3");
book1.checkAvailability();

// Try to borrow the same book again
cityLibrary.borrowBook("978-0-345-33968-3");
console.log("\n-----------------------------------\n");

// Return the book
cityLibrary.returnBook("978-0-345-33968-3");
book1.checkAvailability();
console.log("\n-----------------------------------\n");

// Search for books by author
cityLibrary.search("Orwell");
console.log("\n-----------------------------------\n");

//Remove a book from the library
cityLibrary.removeBook("978-0-452-28423-4");
console.log("\nFinal library collection:", cityLibrary.books);
