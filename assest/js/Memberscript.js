/* Member Javascript */
let patable = document.querySelector(".table-container")
let table = document.querySelector(".table")
let addbook = document.querySelector(".btn-add")

let par = document.querySelector(".table tbody");

// Event listeners خارج دالة Add
par.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-edit")) {
        const row = e.target.closest("tr"); 
        const cells = row.querySelectorAll("td"); 
        
        cells.forEach(td => {
            if (!td.querySelector("button") && !td.querySelector("span")) {
                const input = document.createElement("input");
                input.type = "text";
                input.value = td.textContent;
                input.classList.add("edit-input");
                td.textContent = "";
                td.appendChild(input);
                input.addEventListener("blur", function () {
                    td.textContent = input.value;
                });
            }
        });
        
        row.querySelector("input")?.focus();
    }
});

par.addEventListener("click", function(e){
    if(e.target.classList.contains("btn-delete")){
         let del = e.target.closest("tr");
         del.remove();
    }
});

par.addEventListener("click", function(e){
     if(e.target.classList.contains("btn-view")) { 
        const row = e.target.closest("tr");
        const memberName = row.querySelectorAll("td")[1].textContent;
        alert(
            `📚 Oops! Looks like ${memberName} hasn't borrowed any books yet.\n` +
            `Or maybe our secret library database is taking a coffee break ☕😆\n` +
            `(This feature will work once we connect it to a real database!)`
        );        
    }


     if (e.target.classList.contains("badge-active")) {
        let inactive = document.createElement("span");
        inactive.classList.add("badge", "badge-inactive");
        inactive.textContent = "Expired";
        e.target.parentNode.replaceChild(inactive, e.target);
    }

    if (e.target.classList.contains("badge-inactive")) {
        let active 
        = document.createElement("span");
        active.classList.add("badge", "badge-pending");
        active.textContent = "Pending";
        e.target.parentNode.replaceChild(active, e.target);
    }

    if (e.target.classList.contains("badge-pending")) {
        let active 
        = document.createElement("span");
        active.classList.add("badge", "badge-active");
        active.textContent = "Active";
        e.target.parentNode.replaceChild(active, e.target);
    }
});

addbook.addEventListener("click", function (e) {
    e.preventDefault();

    let tr = document.createElement("tr")
    let td1 = document.createElement("td")
    let td2 = document.createElement("td")
    let td3 = document.createElement("td")
    let td4 = document.createElement("td")

    let intd = document.createElement("input")
    intd.classList.add("edit-input");
    intd.value = td1.textContent;
    td1.textContent = "";
    td1.appendChild(intd)
    intd.focus();
    intd.addEventListener('blur', function () {
        td1.textContent = intd.value;
    })

    let intd1 = document.createElement("input")
    intd1.classList.add("edit-input");
    intd1.value = td2.textContent;
    td2.textContent = "";
    td2.appendChild(intd1)
    intd1.addEventListener('blur', function () {
        td2.textContent = intd1.value;
    })

    let intd2 = document.createElement("input")
    intd2.classList.add("edit-input");
    intd2.value = td3.textContent;
    td3.textContent = "";
    td3.appendChild(intd2)
    intd2.addEventListener('blur', function () {
        td3.textContent = intd2.value;
    })

    let intd3 = document.createElement("input")
    intd3.classList.add("edit-input");
    intd3.value = td4.textContent;
    td4.textContent = "";
    td4.appendChild(intd3)
    intd3.addEventListener('blur', function () {
        td4.textContent = intd3.value;
    })

    let td5 = document.createElement("td")
    let statusSpan = document.createElement("span");
    statusSpan.className = "badge badge-active";
    statusSpan.textContent = "Active";
    td5.appendChild(statusSpan);

    let td6 = document.createElement("td")
    let actions = document.createElement("div")
    actions.classList.add("action-buttons")
    
    let Booksbutt = document.createElement("button")
    Booksbutt.className = "btn btn-view";
    Booksbutt.textContent = "📚 Books";

    let editbutt = document.createElement("button")
    editbutt.className = "btn btn-edit";
    editbutt.textContent = "✏️ Edit";

    let delbutt = document.createElement("button")
    delbutt.className = "btn btn-delete";
    delbutt.textContent = "🗑️ Delete";

    actions.appendChild(Booksbutt);
    actions.appendChild(editbutt);
    actions.appendChild(delbutt);
    td6.appendChild(actions);
    
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    tr.appendChild(td5);
    tr.appendChild(td6);

    document.querySelector(".table tbody").appendChild(tr);
});
/* End Member Javascript */
