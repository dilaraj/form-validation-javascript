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
    } else if (country.validity.patternMismatch) {
        countryError.textContent = `Country should be at between 4-56 characters; you entered ${country.value.length}`
    }
    countryError.className = "error active"
}

/*
Postal Code Validation:
- Has to be of type: "Numbers" 
- Has to be exactly of length 4
*/

const postcode = document.querySelector('#postcode');
const postcodeError = document.querySelector('#postcode + span.error');

postcode.addEventListener('input', (event) => {
    if (postcode.validity.valid) {
        postcodeError.textContent = "";
        postcodeError.className = "error";
    } else {
        showPostcodeError();
    }
})

const showPostcodeError = () => {
    if (postcode.validity.valueMissing) {
        postcodeError.textContent = "This field cannot be left empty";
    } else if (postcode.validity.typeMismatch) {
        postcodeError.textContent = `Postcode should be of numeric type`
    } else if (postcode.validity.patternMismatch) {
        postcodeError.textContent = `Postcode should be at 4 digits; you entered ${postcode.value.length}`
    } 

    postcodeError.className = "error active"
}

/* 
Password Validation:
- Has to have at least 1 capital letter, 1 number and 1 special character [!,*,?,-,>,<,^,%,$,#,@]
- Minimum 8 characters
*/

const password = document.querySelector('#password');
const passwordError = document.querySelector('#password + span.error');

password.addEventListener('input', (event) => {
    if (password.validity.valid) {
        passwordError.textContent = "";
        passwordError.className = "error";
    } else {
        showPasswordError();
    }
})

const showPasswordError = () => {
    if (password.validity.valueMissing) {
        passwordError.textContent = "This field cannot be left empty";
    } else if (password.validity.patternMismatch) {
        passwordError.textContent = "Password must have at least 1 capital letter, 1 number and 1 special character [!,*,?,-,>,<,^,%,$,#,@]";
    } 

    passwordError.className = "error active";
}

/* 
Conf-Password Validation:
- Has to match the initial password
*/

const confPassword = document.querySelector('#conf-password');
const confPasswordError = document.querySelector('#conf-password + span.error');

const validateConfPassword = () => {
    confPassword.setCustomValidity(
        confPassword.value && confPassword.value !== password.value
            ? "Passwords do not match!"
            : ""
    );

    if (confPassword.validity.valueMissing) {
        confPasswordError.textContent = "This field cannot be left empty";
    } else if (confPassword.validity.customError) {
        confPasswordError.textContent = confPassword.validationMessage;
    } else {
        confPasswordError.textContent = "";
    }

    confPasswordError.className =
        confPassword.validity.valid ? "error" : "error active";
};

confPassword.addEventListener("input", validateConfPassword);
password.addEventListener("input", validateConfPassword);


const form = document.querySelector('form');

form.addEventListener("submit", (event) => {
    if (!email.validity.valid) {
        showEmailError();
        event.preventDefault();
    } else if (!country.validity.valid) {
        showCountryError();
        event.preventDefault();
    } else if (!postcode.validity.valid) {
        showPostcodeError();
        event.preventDefault();
    } else if (!password.validity.valid) {
        showPasswordError();
        event.preventDefault();
    } else if (!confPassword.validity.valid) {
        showConfPasswordError();
        event.preventDefault();
    }
})