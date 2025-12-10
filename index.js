const myLibrary = [];

function Book(author, title, pages) {
  this.author = author;
  this.title = title;
  this.pages = pages;

}

function addBookToLibrary(author,title,pages) {
    Book.call(author,title,pages);
    addBookToLibrary.prototype.display = function(){
        const table = document.querySelector('.table');
        myLibrary.forEach(loop => {
            const tr = document.createElement("tr");
            const author = document.createElement("td");
            author.style.border = "2px solid black";
            const title = document.createElement("td");
            title.style.border = "2px solid black";
            const pages = document.createElement("td");
            pages.style.border = "2px solid black";
            const Delete = document.createElement("td");
            Delete.style.border = "2px solid black";
            Delete.style.width = "3.5vw";
            const delBtn = document.createElement("button");
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", ()=>{
                table.removeChild(tr);
            });
            author.textContent = loop.author;
            title.textContent = loop.title;
            pages.textContent = loop.pages;
            tr.appendChild(author);
            tr.appendChild(title);
            tr.appendChild(pages);
            tr.appendChild(Delete);
            Delete.appendChild(delBtn);
            table.appendChild(tr);
        });
    }
}

const NewBook = document.querySelector('.New-btn');
NewBook.addEventListener('click', ()=>{
    const author = prompt("Add Author");
    const title = prompt("Add Title");
    const pages = prompt("Add Page");
    if(author.trim() == "" || title.trim() == "" || pages.trim() == ""){
    alert("Empty Inputs Please Try to Create Again!")
    
    }else if(author.length > 30 || title.length > 25 || pages.length > 20){
        alert("Falsy Information Please Fill Real Information");
    }else{
    myLibrary.pop();
    myLibrary.push({author:author, title:title, pages:pages});
    const book = new addBookToLibrary();
    book.display();
    }
});

