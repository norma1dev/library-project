const cardContainer = document.getElementsByClassName("card-container");


// ^^^ returns a Nodelist.
const myLibrary = [];


const di0log = document.getElementById("dialog");
const dialogOpenBtn= document.querySelector('.dialog-opn-btn');
const dialogClsBtn= document.querySelector('.dialog-cls-btn');
const dialogSubmitbtn= document.querySelector(".dialog-submit-btn");
const form = document.querySelector("#book-info-form");
const rmv2Button = document.getElementsByClassName("rmv-btn");


function addEventList() {
    for(let i = 0; i < rmv2Button.length; i++){
    rmv2Button[i].addEventListener("click", removeB);
}
}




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
   let showDiv;
    array.forEach(element => {
       const newDiv = document.createElement('div');
       newDiv.className= "book-card";
     
      const oneChild= document.createElement('div');
      const twoChild= document.createElement('div');
      const thirdChild= document.createElement('div');
      const fourChild= document.createElement('div');
      const removeBtn= document.createElement('button');
     
      oneChild.className= "title";
      twoChild.className= "author";
      thirdChild.className="page-count";
      fourChild.className= "read-stat";
      removeBtn.className = "rmv-btn";
     
      oneChild.textContent= element.title;
      twoChild.textContent= "Author: ";
      thirdChild.textContent="Page Count: ";
      fourChild.textContent="Read: ";
      removeBtn.textContent = "Remove Book";
     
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
     
      newDiv.append(oneChild, twoChild, thirdChild, fourChild, removeBtn);
      newDiv.setAttribute('data-num-id', element.id);
      showDiv=newDiv;
    });
      cardContainer[0].appendChild(showDiv);
   
}




//dialog


dialogOpenBtn.addEventListener("click" , () => {
    di0log.showModal();
   
})


dialogClsBtn.addEventListener('click', (e) => {
    e.preventDefault;
    di0log.close();
})


dialogSubmitbtn.addEventListener('click', (e) =>{
    e.preventDefault();
    // const valueArray = Array.from(bookInfo);
    // const valueObj= valueArray.reduce((acc,input))


    const currentKey = new FormData(form);
    const formObj = Object.fromEntries(currentKey);
    // console.log(formObj['book-author']);


    addToLibrary(formObj['book-author'], formObj['book-title'], formObj['book-page-count'], formObj['book-read-stat'] );


    displayBook(myLibrary);
    form.reset();
    di0log.close();
    addEventList();


})
 


function removeB(e){
    e.preventDefault;
    console.log("working");
    const currentDiv = this.parentNode;
    let currentAtt = currentDiv.getAttribute("data-num-id");
    console.log(currentDiv);
    console.log(currentAtt);




    for(const curr of myLibrary){
            console.log(`curr 1 ${curr.id}`);


        if(curr.id === currentAtt){
            console.log(curr.id);
            let indexCurr= myLibrary.indexOf(curr);
            myLibrary.splice(indexCurr, 1);
            currentDiv.remove();


            // currentDiv.parentElement.removeChild(currentDiv);
            // above ^^^^^ does the same thing as currentDiv.remove();
        }
    }


}
