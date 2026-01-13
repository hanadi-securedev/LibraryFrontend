/* PUBLISHER JAVASCRIPT */
let addPublisher = document.querySelector(".btn-add");
let cardsGrid = document.querySelector(".cards-grid");

cardsGrid.addEventListener("click", function (e) {
    e.preventDefault();
    if (e.target.classList.contains("btn-delete")) {
        let card = e.target.closest(".data-card"); 
        card.remove();
    }
});

let serch = document.querySelector(".btn-search")
let searchinput = document.querySelector(".search-input")
let datacardPar = document.querySelectorAll(".data-card")
serch.addEventListener("click", function(e){
    let value = searchinput.value.toLowerCase();

    datacardPar.forEach(card => {
        let text = card.textContent.toLowerCase(); 

        if (text.includes(value)) { 
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
})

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
        let publisherName = e.target.closest(".data-card").querySelector(".card-title").textContent;
        alert("😅 Sorry buddy!\n\nTo view books from publisher '" + publisherName
        + "'\nYou need to be connected to a real database! 📚\n\nCurrently we're working in 'Fantasy Mode' 🎭");
    }
});

addPublisher.addEventListener("click", function (e) {
    e.preventDefault();
    
    let publisherName = prompt("📝 WRITE THE PUBLISHER NAME : ");
    if (!publisherName) return;
    
    let publisherType = prompt("📚 ENTIRE THE PUBLISHER TYPE:");
    if (!publisherType) publisherType = "Publisher";
    
    let publisherEmail = prompt("📧 ENTIRE THE EMAIL : ");
    if (!publisherEmail) publisherEmail = "info@publisher.com";
    
    let publisherPhone = prompt("📞 ENTIRE THE PUBLISHER PHONE : ");
    if (!publisherPhone) publisherPhone = "+123 456 7890";
    
    let publisherLocation = prompt("📍 ENTIRE THE LOCATION :");
    if (!publisherLocation) publisherLocation = "Unknown";
    
    let publisherBooks = prompt("📖 ENTIRE THE NUMBER OF BOOKS ");
    if (!publisherBooks) publisherBooks = "0 books";

        let dataCard = document.createElement("div");
    dataCard.classList.add("data-card");
    
    let cardHeader = document.createElement("div");
    cardHeader.classList.add("card-header");
    let div = document.createElement("div");
    
    let cardTitle = document.createElement("h3");
    cardTitle.classList.add("card-title");
    cardTitle.textContent = publisherName;
    
    let cardSubtitle = document.createElement("p");
    cardSubtitle.classList.add("card-subtitle");
    cardSubtitle.textContent = publisherType;
    
    let iconBadge = document.createElement("div");
    iconBadge.classList.add("icon-badge");
    iconBadge.textContent = "📚";
    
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
    detailLabel1.textContent = "Email:";
    let detailValue1 = document.createElement("span");
    detailValue1.classList.add("detail-value");
    detailValue1.textContent = publisherEmail;
    detailRow1.appendChild(detailLabel1);
    detailRow1.appendChild(detailValue1);
    
    let detailRow2 = document.createElement("div");
    detailRow2.classList.add("detail-row");
    let detailLabel2 = document.createElement("span");
    detailLabel2.classList.add("detail-label");
    detailLabel2.textContent = "Phone:";
    let detailValue2 = document.createElement("span");
    detailValue2.classList.add("detail-value");
    detailValue2.textContent = publisherPhone;
    detailRow2.appendChild(detailLabel2);
    detailRow2.appendChild(detailValue2);
    
    let detailRow3 = document.createElement("div");
    detailRow3.classList.add("detail-row");
    let detailLabel3 = document.createElement("span");
    detailLabel3.classList.add("detail-label");
    detailLabel3.textContent = "Location:";
    let detailValue3 = document.createElement("span");
    detailValue3.classList.add("detail-value");
    detailValue3.textContent = publisherLocation;
    detailRow3.appendChild(detailLabel3);
    detailRow3.appendChild(detailValue3);
    
    let detailRow4 = document.createElement("div");
    detailRow4.classList.add("detail-row");
    let detailLabel4 = document.createElement("span");
    detailLabel4.classList.add("detail-label");
    detailLabel4.textContent = "Books in Library:";
    let detailValue4 = document.createElement("span");
    detailValue4.classList.add("detail-value");
    detailValue4.textContent = publisherBooks;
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
    viewBtn.textContent = "📚 Books";
    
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

/* END PUBLISHER JAVASCRIPT */