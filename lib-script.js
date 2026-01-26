let author = 334;
let title= 'abc';
let numberOfPages= 33;
let read = 'no';


const myLibrary = [];


function Book (id) {
    this.author = author;
    this.title = title;
    this.numberOfPages = numberOfPages;
    this.read = read;
    this.id = crypto.randomUUID();


}


function addToLibrary( author, title, numberOfPages, read) {
    let newBook = new Book();
    myLibrary.push(newBook);
}


addToLibrary( author, title, numberOfPages, read);
