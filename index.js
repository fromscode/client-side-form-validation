const email = document.querySelector("#email");
const emailError = document.querySelector("p.email");

email.addEventListener("input", () => {
    if (email.validity.valid) {
        emailError.textContent = "";
        email.classList.remove("invalid");
    } else if (email.validity.valueMissing) {
        emailError.textContent = "You need to enter an email address";
        email.classList.add("invalid");
    } else if (email.validity.typeMismatch) {
        emailError.textContent = "Entered email needs to be an email address";
        email.classList.add("invalid");
    }
});

const country = document.querySelector("#country");
const addrError = document.querySelector("p.addr");

country.addEventListener("click", () => {
    if (country.value === "null") {
        addrError.textContent = "Please select a country";
    } else {
        addrError.textContent = "";
    }
});

const postal = document.querySelector("#postal");
const postalError = document.querySelector("p.postal");

postal.addEventListener("input", () => {
    if (postal.validity.valid) {
        postalError.textContent = "";
        postal.classList.remove("invalid");
    } else if (postal.validity.valueMissing) {
        postal.classList.add("invalid");
        postalError.textContent = "Postal code should not be empty";
    } else if (postal.validity.patternMismatch) {
        postal.classList.add("invalid");
        postalError.textContent =
            "Postal code should be of this format: XXX-XXX or XXXXXX";
    }
});

const password = document.querySelector("#password");
const passwordError = document.querySelector("p.password");

password.addEventListener("input", () => {
    if (password.validity.tooShort) {
        passwordError.textContent = "At least 6 characters";
        password.classList.remove("invalid");
    } else {
        const value = password.value;
        let charCount = 0;
        let numCount = 0;
        let symbolCount = 0;
        for (const c of value) {
            if (c === " ") continue;

            if ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z")) ++charCount;
            else if (c >= "0" && c <= "9") ++numCount;
            else ++symbolCount;
        }

        if (charCount === 0) {
            passwordError.textContent =
                "Password should contain at least one character";
            password.classList.add("invalid");
        } else if (numCount === 0) {
            passwordError.textContent =
                "Password should contain at least one integer";
            password.classList.add("invalid");
        } else if (symbolCount === 0) {
            passwordError.textContent =
                "Password should contain at least one symbol";
            password.classList.add("invalid");
        } else {
            passwordError.textContent = "";
            password.classList.remove("invalid");
        }
    }
});

const confirmPassword = document.querySelector("#confirm-password");
const confirmError = document.querySelector("p.confirm-password");

confirmPassword.addEventListener("input", () => {
    const value = password.value;
    if (confirmPassword.value !== value) {
        confirmError.textContent = "Passwords do not match";
        confirmPassword.classList.add("invalid");
    } else {
        confirmError.textContent = "";
        confirmPassword.classList.remove("invalid");
    }
});

const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (email.classList.contains("invalid")) {
        email.dispatchEvent(new KeyboardEvent("input"));
    } else if (country.value === "null") {
        console.log("TE");
        country.click();
    } else if (postal.classList.contains("invalid"))
        postal.dispatchEvent(new KeyboardEvent("input"));
    else if (password.classList.contains("invalid")) {
        password.dispatchEvent(new KeyboardEvent("input"));
    }
    else if (confirmPassword.classList.contains("invalid")) {
        confirmPassword.dispatchEvent(new KeyboardEvent("input"));
    }
    else {
        alert("Congrats!");
        form.reset();
    }
});
