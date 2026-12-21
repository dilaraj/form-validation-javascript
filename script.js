/* 
Email Validation:
- Has to be of type email
- minimum length of 8
*/
const email = document.querySelector("#mail");
const emailError = document.querySelector('#mail + span.error');

email.addEventListener('input', (event) => {
    if (email.validity.valid) {
        emailError.textContent = "";
        emailError.className = "error";
    } else {
        showEmailError();
    }
})

const showEmailError = () => {
    if (email.validity.valueMissing) {
        emailError.textContent = "This field cannot be left empty";
    } else if (email.validity.typeMismatch) {
        emailError.textContent = "Entered value needs to be a email address";
    } else if (email.validity.tooShort) {
        emailError.textContent = `Email should be at least ${email.minLength} characters; you entered ${email.value.length}.`;
    }
    emailError.className = "error active";
}

/* 
Country Validation:
- Minimum 4 Letters
- Maximum 56 Letters
- Has to be of type: 'Text'
*/

const country = document.querySelector('#country')
const countryError = document.querySelector('#country + span.error');

country.addEventListener('input', (event) => {
    if (country.validity.valid) {
        countryError.textContent = "";
        countryError.className = "error";
    } else {
        showCountryError();
    }
})

const showCountryError = () => {
    if (country.validity.valueMissing) {
        countryError.textContent = "This field cannot be left empty";
        // come back to pattern mismatch
    } else if (country.validity.patterMismatch) {
        countryError.textContent = "Country can only be of type 'text'"
    } else if (country.validity.tooShort) {
        countryError.textContent = `Country should be at least ${country.minLength} characters; you entered ${country.value.length}`
    } else if (country.validity.tooLong) {
        countryError.textContent = `Country should have a maximum of ${country.maxLength} characters; you entered ${country.value.length}`
    }
    countryError.className = "error active"
}

/*
Postal Code Validation:
- Has to be of type: "Numbers" 
- Has to be exactly of length 4
*/

/* 
Password Validation:
- Has to have at least 1 capital letter, 1 number and 1 special character [!,*,?,-,>,<,^,%,$,#,@]
- Minimum 8 characters
*/

/* 
Conf-Password Validation:
- Has to match the initial password
*/


const form = document.querySelector('form');

form.addEventListener("submit", (event) => {
    if (!email.validity.valid) {
        showEmailError();
        event.preventDefault();
    } else if (!country.validity.valid) {
        showCountryError();
        event.preventDefault();
    }
})