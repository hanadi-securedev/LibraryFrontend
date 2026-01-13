/* AUTHORS JAVASCRIPT */
let addAuthor = document.querySelector(".btn-add");
let tableBody = document.querySelector(".data-table tbody");

tableBody.addEventListener("click", function (e) {
    e.preventDefault();
    if (e.target.classList.contains("btn-delete")) {
        let row = e.target.closest("tr"); 
        row.remove();
    }
});

let search = document.querySelector(".btn-search");
let nameInput = document.querySelector(".search-input[placeholder='Search by Author Name...']");
let nationalityInput = document.querySelector(".search-input[placeholder='Search by Nationality...']");

search.addEventListener("click", function(e){
    e.preventDefault();
    let nameValue = nameInput.value.toLowerCase();
    let nationalityValue = nationalityInput.value.toLowerCase();
    
    let allRows = document.querySelectorAll(".data-table tbody tr");
    
    allRows.forEach(row => {
        let authorName = row.cells[1].textContent.toLowerCase(); 
        let authorNationality = row.cells[2].textContent.toLowerCase(); 
        
        let matchesName = nameValue === "" || authorName.includes(nameValue);
        let matchesNationality = nationalityValue === "" || authorNationality.includes(nationalityValue);
        
        if (matchesName && matchesNationality) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
});

tableBody.addEventListener("click", function (e) {
    e.preventDefault();
    
    if (e.target.tagName === "TD" && !e.target.querySelector(".action-buttons")) {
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
});

tableBody.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-view")) {
        e.preventDefault();
        let authorName = e.target.closest("tr").cells[1].textContent;
        alert("😅 Oops! Sorry buddy!\n\nTo view books by author '" + authorName 
        + "'\nYou need to be connected to a real database! 📚\n\nCurrently we're working in 'Fantasy Mode' 🎭");
    }
});

addAuthor.addEventListener("click", function (e) {
    e.preventDefault();
    
    let authorId = prompt("🆔 ENTER AUTHOR ID (e.g., A-009):");
    if (!authorId) return;
    
    let authorName = prompt("✍️ ENTER AUTHOR NAME:");
    if (!authorName) authorName = "Unknown Author";
    
    let authorNationality = prompt("🌍 ENTER NATIONALITY (e.g., 🇺🇸 American):");
    if (!authorNationality) authorNationality = "Unknown";
    
    let notableWorks = prompt("📖 ENTER NOTABLE WORKS (separate with commas):");
    if (!notableWorks) notableWorks = "N/A";
    
    let booksCount = prompt("📚 ENTER NUMBER OF BOOKS IN LIBRARY:");
    if (!booksCount) booksCount = "0 books";
    else if (!booksCount.includes("book")) booksCount += " books";
    
    let newRow = document.createElement("tr");
    
    newRow.innerHTML = `
        <td>${authorId}</td>
        <td>${authorName}</td>
        <td>${authorNationality}</td>
        <td>${notableWorks}</td>
        <td>${booksCount}</td>
        <td>
            <div class="action-buttons">
                <button class="btn btn-view">📚 Books</button>
                <button class="btn btn-edit">✏️ Edit</button>
                <button class="btn btn-delete">🗑️</button>
            </div>
        </td>
    `;
    
    tableBody.appendChild(newRow);
    
    alert("✅ Author added successfully! 🎉");
});

/* END AUTHORS JAVASCRIPT */