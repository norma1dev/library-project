const cardContainer = document.getElementsByClassName("card-container");
const myLibrary = [];


function Book (author, title, numberOfPages, read, id) {
    this.author = author;
    this.title = title;
    this.numberOfPages = numberOfPages;
    this.read = read;
    this.id = crypto.randomUUID();


}


function addToLibrary( author, title, numberOfPages, read) {
    let newBook = new Book(author, title, numberOfPages, read);
    myLibrary.push(newBook);
}




function displayBook(array){
    array.forEach(element => {
       const newDiv = document.createElement('div');
       newDiv.className= "book-card";
     
      const oneChild= document.createElement('div');
      const twoChild= document.createElement('div');
      const thirdChild= document.createElement('div');
      const fourChild= document.createElement('div');
     
      oneChild.className= "title";
      twoChild.className= "author";
      thirdChild.className="page-count";
      fourChild.className= "read-stat";
     
      oneChild.textContent= element.title;
      twoChild.textContent= "Author: ";
      thirdChild.textContent="Page Count: ";
      fourChild.textContent="Read: ";
     
      const twoGChild= document.createElement('span');
      const thirdGChild= document.createElement('span');
      const fourGChild= document.createElement('span');


      twoGChild.className="author-text G-child";
      thirdGChild.className= "page-count-text G-child";
      fourGChild.className= "read-stat-text G-child";
     
      twoGChild.textContent = element.author;
      thirdGChild.textContent = element.numberOfPages;
      fourGChild.textContent = element.read;
     
     
      twoChild.appendChild(twoGChild);
      thirdChild.appendChild(thirdGChild);
      fourChild.appendChild(fourGChild);
     
      newDiv.append(oneChild, twoChild, thirdChild, fourChild);
                   
      cardContainer[0].append(newDiv);
    });
   
}
