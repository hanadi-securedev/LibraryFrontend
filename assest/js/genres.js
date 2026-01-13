/* GENRES JAVASCRIPT */
let addGenre = document.querySelector(".btn-add");
let cardsGrid = document.querySelector(".cards-grid");

cardsGrid.addEventListener("click", function (e) {
    e.preventDefault();
    if (e.target.classList.contains("btn-delete")) {
        let card = e.target.closest(".data-card"); 
        card.remove();
    }
});

let search = document.querySelector(".btn-search");
let searchInput = document.querySelector(".search-input");
let datacardPar = document.querySelectorAll(".data-card");

search.addEventListener("click", function(e){
    let value = searchInput.value.toLowerCase();

    datacardPar.forEach(card => {
        let text = card.textContent.toLowerCase(); 

        if (text.includes(value)) { 
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

cardsGrid.addEventListener("click", function (e) {
    e.preventDefault();
    
    if (e.target.classList.contains("card-title")) {
        let input = document.createElement("input");
        input.type = "text";
        input.value = e.target.textContent;
        input.classList.add("edit-input");
        e.target.parentNode.replaceChild(input, e.target);
        input.focus();
        input.addEventListener('blur', function () {
            let newSpan = document.createElement('h3');
            newSpan.classList.add('card-title');
            newSpan.textContent = input.value;
            input.parentNode.replaceChild(newSpan, input);
        });
    }
    
    if (e.target.classList.contains("card-subtitle")) {
        let input = document.createElement("input");
        input.type = "text";
        input.value = e.target.textContent;
        input.classList.add("edit-input");
        e.target.parentNode.replaceChild(input, e.target);
        input.focus();
        input.addEventListener('blur', function () {
            let newSpan = document.createElement('p');
            newSpan.classList.add('card-subtitle');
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
});

cardsGrid.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-view")) {
        e.preventDefault();
        let genreName = e.target.closest(".data-card").querySelector(".card-title").textContent;
        alert("😅 Oops! Sorry buddy!\n\nTo view books from genre '" + genreName 
        + "'\nYou need to be connected to a real database! 📚\n\nCurrently we're working in 'Fantasy Mode' 🎭");
    }
});

addGenre.addEventListener("click", function (e) {
    e.preventDefault();
    
    let genreName = prompt("📝 WRITE THE GENRE NAME:");
    if (!genreName) return;
    
    let genreDescription = prompt("📚 ENTER THE GENRE DESCRIPTION:");
    if (!genreDescription) genreDescription = "General Genre";
    
    let genreIcon = prompt("🎨 ENTER AN EMOJI ICON (e.g., 📖, 🚀, 🧙‍♂️):");
    if (!genreIcon) genreIcon = "📖";
    
    let totalBooks = prompt("📊 ENTER TOTAL NUMBER OF BOOKS:");
    if (!totalBooks) totalBooks = "0 books";
    
    let availableBooks = prompt("✅ ENTER AVAILABLE BOOKS:");
    if (!availableBooks) availableBooks = "0 books";
    
    let borrowedBooks = prompt("📤 ENTER BORROWED BOOKS:");
    if (!borrowedBooks) borrowedBooks = "0 books";
    
    let popularBook = prompt("⭐ ENTER MOST POPULAR BOOK:");
    if (!popularBook) popularBook = "N/A";
    
    let dataCard = document.createElement("div");
    dataCard.classList.add("data-card");
    
    let cardHeader = document.createElement("div");
    cardHeader.classList.add("card-header");
    let div = document.createElement("div");
    
    let cardTitle = document.createElement("h3");
    cardTitle.classList.add("card-title");
    cardTitle.textContent = genreName;
    
    let cardSubtitle = document.createElement("p");
    cardSubtitle.classList.add("card-subtitle");
    cardSubtitle.textContent = genreDescription;
    
    let iconBadge = document.createElement("div");
    iconBadge.classList.add("icon-badge");
    iconBadge.textContent = genreIcon;
    
    div.appendChild(cardTitle);
    div.appendChild(cardSubtitle);
    cardHeader.appendChild(div);
    cardHeader.appendChild(iconBadge);
    dataCard.appendChild(cardHeader);
    
    let cardDetails = document.createElement("div");
    cardDetails.classList.add("card-details");
    
    let detailRow1 = document.createElement("div");
    detailRow1.classList.add("detail-row");
    let detailLabel1 = document.createElement("span");
    detailLabel1.classList.add("detail-label");
    detailLabel1.textContent = "Total Books:";
    let detailValue1 = document.createElement("span");
    detailValue1.classList.add("detail-value");
    detailValue1.textContent = totalBooks;
    detailRow1.appendChild(detailLabel1);
    detailRow1.appendChild(detailValue1);
    
    let detailRow2 = document.createElement("div");
    detailRow2.classList.add("detail-row");
    let detailLabel2 = document.createElement("span");
    detailLabel2.classList.add("detail-label");
    detailLabel2.textContent = "Available:";
    let detailValue2 = document.createElement("span");
    detailValue2.classList.add("detail-value");
    detailValue2.textContent = availableBooks;
    detailRow2.appendChild(detailLabel2);
    detailRow2.appendChild(detailValue2);
    
    let detailRow3 = document.createElement("div");
    detailRow3.classList.add("detail-row");
    let detailLabel3 = document.createElement("span");
    detailLabel3.classList.add("detail-label");
    detailLabel3.textContent = "Borrowed:";
    let detailValue3 = document.createElement("span");
    detailValue3.classList.add("detail-value");
    detailValue3.textContent = borrowedBooks;
    detailRow3.appendChild(detailLabel3);
    detailRow3.appendChild(detailValue3);
    
    // Most Popular Book
    let detailRow4 = document.createElement("div");
    detailRow4.classList.add("detail-row");
    let detailLabel4 = document.createElement("span");
    detailLabel4.classList.add("detail-label");
    detailLabel4.textContent = "Most Popular:";
    let detailValue4 = document.createElement("span");
    detailValue4.classList.add("detail-value");
    detailValue4.textContent = popularBook;
    detailRow4.appendChild(detailLabel4);
    detailRow4.appendChild(detailValue4);
    
    cardDetails.appendChild(detailRow1);
    cardDetails.appendChild(detailRow2);
    cardDetails.appendChild(detailRow3);
    cardDetails.appendChild(detailRow4);
    dataCard.appendChild(cardDetails);
    
    
    let cardActions = document.createElement("div");
    cardActions.classList.add("card-actions");
    
    let viewBtn = document.createElement("button");
    viewBtn.classList.add("btn", "btn-view");
    viewBtn.textContent = "📚 View Books";
    
    let editBtn = document.createElement("button");
    editBtn.classList.add("btn", "btn-edit");
    editBtn.textContent = "✏️ Edit";
    
    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("btn", "btn-delete");
    deleteBtn.textContent = "🗑️";
    
    cardActions.appendChild(viewBtn);
    cardActions.appendChild(editBtn);
    cardActions.appendChild(deleteBtn);
    dataCard.appendChild(cardActions);
    
    cardsGrid.appendChild(dataCard);
});

/* END GENRES JAVASCRIPT */