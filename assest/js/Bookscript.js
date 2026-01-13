/* BOOK JAVASCRIPT */
let add = document.querySelector("#btnbook-add");
let grid = document.querySelector(".books-grid");
let BookNAME = document.querySelector("#BookNAME");
let BookAuthorInput = document.querySelector("#BookAuthor"); // Changed name
let BookISBN = document.querySelector("#BookISBN");
let BookPublisher = document.querySelector("#BookPublisher");
let BookYear = document.querySelector("#BookYear");
let BookGener = document.querySelector("#BookGener");



/* Delete BOOK */
grid.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-delete")) {
        let card = e.target.closest(".book-card");
        card.remove();
    }
});

/* Add BOOK */
add.addEventListener("click", function (e) {
    e.preventDefault();

    let bookcard = document.createElement("div");
    bookcard.classList.add("book-card"); 

    let bookHeader = document.createElement("div");
    bookHeader.classList.add("book-header"); 

    let div = document.createElement("div");

    let booktitle = document.createElement("h3");
    booktitle.classList.add("book-title"); 
    booktitle.textContent = BookNAME.value; 

    let bookAuthor = document.createElement("p");
    bookAuthor.classList.add("book-author");
    bookAuthor.textContent = "by " + BookAuthorInput.value; 

    let bookISBN = document.createElement("p");
    bookISBN.classList.add("book-isbn"); 
    bookISBN.textContent = "ISBN: " + BookISBN.value; 

    let Ava = document.createElement("span");
    Ava.classList.add("availability-badge", "available");
    Ava.textContent = "Available";

    div.appendChild(booktitle);
    div.appendChild(bookAuthor);
    div.appendChild(bookISBN);

    bookHeader.appendChild(div);
    bookHeader.appendChild(Ava);
    bookcard.appendChild(bookHeader);

    let bookdetails = document.createElement("div");
    bookdetails.classList.add("book-details"); 

    let detailRow1 = document.createElement("div");
    detailRow1.classList.add("detail-row");
    let detailLabel1 = document.createElement("span");
    detailLabel1.classList.add("detail-label");
    detailLabel1.textContent = "Publisher:";
    let detailValue1 = document.createElement("span");
    detailValue1.classList.add("detail-value");
    detailValue1.textContent = BookPublisher.value; 
    detailRow1.appendChild(detailLabel1);
    detailRow1.appendChild(detailValue1);

    let detailRow2 = document.createElement("div");
    detailRow2.classList.add("detail-row");
    let detailLabel2 = document.createElement("span");
    detailLabel2.classList.add("detail-label");
    detailLabel2.textContent = "Year:";
    let detailValue2 = document.createElement("span");
    detailValue2.classList.add("detail-value");
    detailValue2.textContent = BookYear.value; 
    detailRow2.appendChild(detailLabel2);
    detailRow2.appendChild(detailValue2);

    let detailRow3 = document.createElement("div");
    detailRow3.classList.add("detail-row");
    let detailLabel3 = document.createElement("span");
    detailLabel3.classList.add("detail-label");
    detailLabel3.textContent = "Genre:";
    let detailValue3 = document.createElement("span");
    detailValue3.classList.add("detail-value");
    detailValue3.textContent = BookGener.value; 
    detailRow3.appendChild(detailLabel3);
    detailRow3.appendChild(detailValue3);

    bookdetails.appendChild(detailRow1);
    bookdetails.appendChild(detailRow2);
    bookdetails.appendChild(detailRow3);

    bookcard.appendChild(bookdetails);

    let bookaction = document.createElement("div");
    bookaction.classList.add("book-actions");

    let editbutton = document.createElement("button");
    editbutton.classList.add("btn", "btn-edit");
    editbutton.textContent = "✏️ Edit"; 

    let deletebutton = document.createElement("button");
    deletebutton.classList.add("btn", "btn-delete");
    deletebutton.textContent = "🗑️ Delete"; 

    bookaction.appendChild(editbutton);
    bookaction.appendChild(deletebutton);

    bookcard.appendChild(bookaction);

    grid.appendChild(bookcard); 

  
    BookNAME.value = "";
    BookAuthorInput.value = "";
    BookISBN.value = "";
    BookPublisher.value = "";
    BookYear.value = "";
    BookGener.value = "";
});

/* Edit BOOK */
grid.addEventListener("click", function(e) { 
    
    if (e.target.classList.contains("btn-edit")) {
        
    }

    if (e.target.classList.contains("book-title")) {
        let input = document.createElement("input");
        input.type = "text";
        input.value = e.target.textContent;
        input.classList.add("edit-input");
        e.target.parentNode.replaceChild(input, e.target);
        input.focus();
        input.addEventListener('blur', function () {
            let newSpan = document.createElement('h3');
            newSpan.classList.add('book-title');
            newSpan.textContent = input.value;
            input.parentNode.replaceChild(newSpan, input);
        });
    }

    if (e.target.classList.contains("book-author")) {
        let input = document.createElement("input");
        input.type = "text";
        input.value = e.target.textContent;
        input.classList.add("edit-input");
        e.target.parentNode.replaceChild(input, e.target);
        input.focus();
        input.addEventListener('blur', function () {
            let newSpan = document.createElement('p');
            newSpan.classList.add('book-author');
            newSpan.textContent = input.value;
            input.parentNode.replaceChild(newSpan, input);
        });
    }

    if (e.target.classList.contains("book-isbn")) {
        let input = document.createElement("input");
        input.type = "text";
        input.value = e.target.textContent;
        input.classList.add("edit-input");
        e.target.parentNode.replaceChild(input, e.target);
        input.focus();
        input.addEventListener('blur', function () {
            let newSpan = document.createElement('p');
            newSpan.classList.add('book-isbn');
            newSpan.textContent = input.value;
            input.parentNode.replaceChild(newSpan, input);
        });
    }

    if (e.target.classList.contains("detail-value")) {
        let input = document.createElement("input");
        input.type = "text";
        input.value = e.target.textContent;
        input.classList.add("edit-input");
        e.target.parentNode.replaceChild(input, e.target);
        input.focus();
        input.addEventListener('blur', function () {
            let newSpan = document.createElement('span');
            newSpan.classList.add('detail-value');
            newSpan.textContent = input.value;
            input.parentNode.replaceChild(newSpan, input);
        });
    }

    if (e.target.classList.contains("available")) {
        let unavaileb = document.createElement("span");
        unavaileb.classList.add("availability-badge", "unavailable");
        unavaileb.textContent = "Checked Out";
        e.target.parentNode.replaceChild(unavaileb, e.target);
    }

    if (e.target.classList.contains("unavailable")) {
        let availeb = document.createElement("span");
        availeb.classList.add("availability-badge", "available");
        availeb.textContent = "Available";
        e.target.parentNode.replaceChild(availeb, e.target);
    }
});
   
 /* end edit BOOK */

/* End BOOK JAVASCRIPT */