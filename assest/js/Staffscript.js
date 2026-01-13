/* STAFF JAVASCRIPT */
let addStaff = document.querySelector(".btn-add");
let cardsGrid = document.querySelector(".cards-grid");

let staffName = document.querySelector("#staffName");
let staffTitle = document.querySelector("#staffTitle");
let staffEmail = document.querySelector("#staffEmail");
let staffPhone = document.querySelector("#staffPhone");
let staffBranch = document.querySelector("#staffBranch");


cardsGrid.addEventListener("click", function (e) {
    e.preventDefault();
    if (e.target.classList.contains("btn-delete")) {
        let card = e.target.closest(".data-card"); 
        card.remove();
    }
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
    
    if (e.target.classList.contains("badge-active")) {
        let onLeave = document.createElement("span");
        onLeave.classList.add("badge", "badge-pending");
        onLeave.textContent = "On Leave";
        e.target.parentNode.replaceChild(onLeave, e.target);
    }
    
    if (e.target.classList.contains("badge-pending")) {
        let active = document.createElement("span");
        active.classList.add("badge", "badge-active");
        active.textContent = "Active";
        e.target.parentNode.replaceChild(active, e.target);
    }
});

addStaff.addEventListener("click", function (e) {
    e.preventDefault();
    
    let nameValue = staffName.value;
    let titleValue = staffTitle.value;
    let emailValue = staffEmail.value;
    let phoneValue = staffPhone.value;
    let branchValue = staffBranch.value;
    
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
        cardSubtitle.textContent = titleValue;
        
        let iconBadge = document.createElement("div");
        iconBadge.classList.add("icon-badge");
        iconBadge.textContent = "👨‍💼";
        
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
        detailValue1.textContent = emailValue;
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
        detailLabel3.textContent = "Branch:";
        let detailValue3 = document.createElement("span");
        detailValue3.classList.add("detail-value");
        detailValue3.textContent = branchValue;
        detailRow3.appendChild(detailLabel3);
        detailRow3.appendChild(detailValue3);
        
        let detailRow4 = document.createElement("div");
        detailRow4.classList.add("detail-row");
        let detailLabel4 = document.createElement("span");
        detailLabel4.classList.add("detail-label");
        detailLabel4.textContent = "Status:";
        let detailValue4 = document.createElement("span");
        detailValue4.classList.add("badge", "badge-active");
        detailValue4.textContent = "Active";
        detailRow4.appendChild(detailLabel4);
        detailRow4.appendChild(detailValue4);
        
        cardDetails.appendChild(detailRow1);
        cardDetails.appendChild(detailRow2);
        cardDetails.appendChild(detailRow3);
        cardDetails.appendChild(detailRow4);
        dataCard.appendChild(cardDetails);
        
        let cardActions = document.createElement("div");
        cardActions.classList.add("card-actions");
        
        let edit = document.createElement("button");
        edit.classList.add("btn", "btn-edit");
        edit.textContent = "✏️ Edit";
        
        let deleteBtn = document.createElement("button");
        deleteBtn.classList.add("btn", "btn-delete");
        deleteBtn.textContent = "🗑️ Remove";
        
        cardActions.appendChild(edit);
        cardActions.appendChild(deleteBtn);
        dataCard.appendChild(cardActions);
        cardsGrid.appendChild(dataCard);
        
        staffName.value = "";
        staffTitle.value = "";
        staffEmail.value = "";
        staffPhone.value = "";
        staffBranch.value = "";
    }
});
/* END STAFF JAVASCRIPT */

