/* TRANSACTIONS JAVASCRIPT */
let addTransaction = document.querySelector(".btn-transaction-add");
let tableBody = document.querySelector("#TransactionTable tbody");



let search = document.querySelector(".btn-search");
let searchInput = document.querySelector(".search-input[placeholder='Search by Book...']");
let dateInput = document.querySelector(".search-input[type='date']");

search.addEventListener("click", function(e){
    e.preventDefault();
    let bookValue = searchInput.value.toLowerCase();
    let dateValue = dateInput.value;
    
    let allRows = document.querySelectorAll("#TransactionTable tbody tr");
    
    allRows.forEach(row => {
        let bookTitle = row.cells[2].textContent.toLowerCase(); 
        let borrowDate = row.cells[3].textContent; 
        let dueDate = row.cells[4].textContent; 
        let returnDate = row.cells[5].textContent; 
        
        let matchesBook = bookValue === "" || bookTitle.includes(bookValue);
        let matchesDate = dateValue === "" || 
                         borrowDate === dateValue || 
                         dueDate === dateValue || 
                         returnDate === dateValue;
        
        if (matchesBook && matchesDate) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
});

tableBody.addEventListener("click", function (e) {
    e.preventDefault();
    
    if (e.target.tagName === "TD" && !e.target.querySelector(".badge")) {
        let input = document.createElement("input");
        input.type = "text";
        input.value = e.target.textContent;
        input.classList.add("edit-input");
        
        let originalContent = e.target.textContent;
        e.target.textContent = "";
        e.target.appendChild(input);
        input.focus();
        
        input.addEventListener('blur', function () {
            let newValue = input.value || originalContent;
            e.target.textContent = newValue;
        });
        
        input.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                input.blur();
            }
        });
    }
    
    // تبديل حالة Status
    if (e.target.classList.contains("badge-pending")) {
        e.target.classList.remove("badge-pending");
        e.target.classList.add("badge-inactive");
        e.target.textContent = "Overdue";
    } else if (e.target.classList.contains("badge-inactive")) {
        e.target.classList.remove("badge-inactive");
        e.target.classList.add("badge-active");
        e.target.textContent = "Returned";
    } else if (e.target.classList.contains("badge-active")) {
        e.target.classList.remove("badge-active");
        e.target.classList.add("badge-pending");
        e.target.textContent = "Borrowed";
    }
});


addTransaction.addEventListener("click", function (e) {
    e.preventDefault();
    
    let transactionId = prompt("🆔 ENTER TRANSACTION ID :");
    if (!transactionId) return;
    
    let memberName = prompt("👤 ENTER MEMBER NAME:");
    if (!memberName) memberName = "Unknown Member";
    
    let bookTitle = prompt("📚 ENTER BOOK TITLE:");
    if (!bookTitle) bookTitle = "Unknown Book";
    
    let borrowDate = prompt("📅 ENTER BORROW DATE (YYYY-MM-DD):");
    if (!borrowDate) borrowDate = new Date().toISOString().split('T')[0];
    
    let dueDate = prompt("⏰ ENTER DUE DATE (YYYY-MM-DD):");
    if (!dueDate) {
        let due = new Date(borrowDate);
        due.setDate(due.getDate() + 14);
        dueDate = due.toISOString().split('T')[0];
    }
    
    let returnDate = prompt("📤 ENTER RETURN DATE (leave empty if not returned):");
    if (!returnDate) returnDate = "-";
    
    let fine = prompt("💰 ENTER FINE AMOUNT (e.g., 0.000 OMR):");
    if (!fine) fine = "0.000 OMR";
    
    let status = prompt("📊 ENTER STATUS (Borrowed/Returned/Overdue):");
    if (!status) status = "Borrowed";
    
    let badgeClass = "badge-pending";
    if (status.toLowerCase() === "returned") {
        badgeClass = "badge-active";
    } else if (status.toLowerCase() === "overdue") {
        badgeClass = "badge-inactive";
    }
    
    let newRow = document.createElement("tr");
    
    newRow.innerHTML = `
        <td>${transactionId}</td>
        <td>${memberName}</td>
        <td>${bookTitle}</td>
        <td>${borrowDate}</td>
        <td>${dueDate}</td>
        <td>${returnDate}</td>
        <td>${fine}</td>
        <td><span class="badge ${badgeClass}">${status}</span></td>
    `;
    
    tableBody.appendChild(newRow);
    
    alert("✅ Transaction added successfully! 🎉");
});

/* END TRANSACTIONS JAVASCRIPT */