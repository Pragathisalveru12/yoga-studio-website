const form = document.querySelector("#enquiry-form");
const fullName = document.querySelector("#full-name");
const email = document.querySelector("#email");
const yogaClass = document.querySelector("#yoga-class");
const status = document.querySelector("#form-status");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (fullName.value.trim() === "") {
        status.textContent = "Please enter your full name.";
        fullName.focus();
        return;
    }

    if (email.value.trim() === "" || !email.validity.valid) {
        status.textContent = "Please enter a valid email address.";
        email.focus();
        return;
    }

    if (yogaClass.value === "") {
        status.textContent = "Please choose a yoga class.";
        yogaClass.focus();
        return;
    }

    form.reset();
    status.textContent = "Demo enquiry validated. No data was sent.";
});

form.addEventListener("input", function () {
    status.textContent = "";
});

// Use our on-page feedback instead of the browser's default pop-ups.
form.noValidate = true;
submitButton.disabled = false;