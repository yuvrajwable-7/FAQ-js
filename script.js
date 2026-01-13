let contactform = document.getElementById("contactform");
let nameV = document.getElementById("name");
let message = document.getElementById("message");

let nameError = document.getElementById("nameError");
let msgError = document.getElementById("msgError");


contactform.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
    if (nameV.value === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    } else {
        nameError.textContent = "";

    }

    if (message.value === "") {
        msgError.textContent = "messasge is required";
        isValid = false;
    } else {
        msgError.textContent = "";

    }

    if (isValid) {
        alert("Form submitted successfully");
        contactform.reset();
    }
})