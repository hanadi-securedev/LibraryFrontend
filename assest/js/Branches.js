
let addBranch = document.querySelector("#btnbranch-add");
let BranchcardsGrid = document.querySelector(".cards-grid");

let branchName = document.querySelector("#branchName");
let branchLocation = document.querySelector("#branchLocation");
let branchAddress = document.querySelector("#branchAddress");
let branchPhone = document.querySelector("#branchPhone");
let branchEmail = document.querySelector("#branchEmail");

BranchcardsGrid.addEventListener("click", function (e) {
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
BranchcardsGrid.addEventListener("click", function (e) {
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
        input.value = e.target.textContent.replace("📍 ", "");
        input.classList.add("edit-input");
        e.target.parentNode.replaceChild(input, e.target);
        input.focus();
        input.addEventListener('blur', function () {
            let newSpan = document.createElement('p');
            newSpan.classList.add('card-subtitle');
            newSpan.textContent = "📍 " + input.value;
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

BranchcardsGrid.addEventListener("click", function(e){
     if(e.target.classList.contains("btn-view")) { 
        let percard = e.target.closest(".data-card");
        let choesname= percard.querySelector(".card-title");
        let branchName = choesname.textContent;
        alert(
            `📚 Oops! Looks like "${branchName}" hasn't hired any staff yet.\n` +
            `Or maybe our HR department is still napping 😴💤\n` +
            `(This feature will work once we connect it to a real database!)`
        );        
    }
});

addBranch.addEventListener("click", function (e) {
    e.preventDefault();
    
    let nameValue = branchName.value;
    let locationValue = branchLocation.value;
    let addressValue = branchAddress.value;
    let phoneValue = branchPhone.value;
    let emailValue = branchEmail.value;
    
    if (nameValue != "") {
        let dataCard = document.createElement("div");
        dataCard.classList.add("data-card");
        
        let cardHeader = document.createElement("div");
        cardHeader.classList.add("card-header");
        let div = document.createElement("div");
        
        let cardTitle = document.createElement("h3");
        cardTitle.classList.add("card-title");
        cardTitle.textContent = nameValue;
        
        let cardSubtitle = document.createElement("p");
        cardSubtitle.classList.add("card-subtitle");
        cardSubtitle.textContent = "📍 " + locationValue;
        
        let iconBadge = document.createElement("div");
        iconBadge.classList.add("icon-badge");
        iconBadge.textContent = "🏢";
        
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
        detailLabel1.textContent = "Address:";
        let detailValue1 = document.createElement("span");
        detailValue1.classList.add("detail-value");
        detailValue1.textContent = addressValue;
        detailRow1.appendChild(detailLabel1);
        detailRow1.appendChild(detailValue1);
        
        let detailRow2 = document.createElement("div");
        detailRow2.classList.add("detail-row");
        let detailLabel2 = document.createElement("span");
        detailLabel2.classList.add("detail-label");
        detailLabel2.textContent = "Phone:";
        let detailValue2 = document.createElement("span");
        detailValue2.classList.add("detail-value");
        detailValue2.textContent = phoneValue;
        detailRow2.appendChild(detailLabel2);
        detailRow2.appendChild(detailValue2);
        
        let detailRow3 = document.createElement("div");
        detailRow3.classList.add("detail-row");
        let detailLabel3 = document.createElement("span");
        detailLabel3.classList.add("detail-label");
        detailLabel3.textContent = "Email:";
        let detailValue3 = document.createElement("span");
        detailValue3.classList.add("detail-value");
        detailValue3.textContent = emailValue;
        detailRow3.appendChild(detailLabel3);
        detailRow3.appendChild(detailValue3);
        
        let detailRow4 = document.createElement("div");
        detailRow4.classList.add("detail-row");
        let detailLabel4 = document.createElement("span");
        detailLabel4.classList.add("detail-label");
        detailLabel4.textContent = "Books:";
        let detailValue4 = document.createElement("span");
        detailValue4.classList.add("detail-value");
        detailValue4.textContent = "0 books";
        detailRow4.appendChild(detailLabel4);
        detailRow4.appendChild(detailValue4);
        
        let detailRow5 = document.createElement("div");
        detailRow5.classList.add("detail-row");
        let detailLabel5 = document.createElement("span");
        detailLabel5.classList.add("detail-label");
        detailLabel5.textContent = "Staff:";
        let detailValue5 = document.createElement("span");
        detailValue5.classList.add("detail-value");
        detailValue5.textContent = "0 employees";
        detailRow5.appendChild(detailLabel5);
        detailRow5.appendChild(detailValue5);
        
        cardDetails.appendChild(detailRow1);
        cardDetails.appendChild(detailRow2);
        cardDetails.appendChild(detailRow3);
        cardDetails.appendChild(detailRow4);
        cardDetails.appendChild(detailRow5);

        dataCard.appendChild(cardDetails);

        let cardaction = document.createElement("div");
        cardaction.classList.add("card-actions")
        let btnview = document.createElement("button");
        btnview.classList.add("btn","btn-view")
        btnview.textContent = "👥 Staff"
        let btnedit = document.createElement("button");
        btnedit.classList.add("btn","btn-edit")
        btnedit.textContent = "✏️ Edit"
        let btndelete = document.createElement("button");
        btndelete.classList.add("btn","btn-delete")
        btndelete.textContent = "🗑️"

        cardaction.appendChild(btnview)
        cardaction.appendChild(btnedit)
        cardaction.appendChild(btndelete)
        dataCard.appendChild(cardaction)

        BranchcardsGrid.appendChild(dataCard)
        
        branchName.value = "";
        branchLocation.value = "";
        branchAddress.value = "";
        branchPhone.value= "";
        branchEmail.value = "";
    
    }});