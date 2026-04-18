function validateForm() {
    // 1. Reset all error and success messages to blank first! 
    // We do this to clear stale content from the previous submission try.
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("bdateError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("topic1Error").innerHTML = "";
    document.getElementById("topic2Error").innerHTML = "";
    document.getElementById("topic3Error").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    let isValid = true;

    
    // SECTION 1: PERSONAL INFORMATION
    
    let name = document.getElementById("fullName").value.trim();
    // Reasoning: We use .trim() so if the user just types spacebars, it gets caught as empty.
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Name must be at least 2 characters.";
        isValid = false;
    }

    let bdateStr = document.getElementById("birthdate").value;
    if (bdateStr === "") {
        document.getElementById("bdateError").innerHTML = "Birthdate cannot be empty.";
        isValid = false;
    } else {
        // We calculate age by comparing the input year to the current year to ensure they are 13+.
        let birthDate = new Date(bdateStr);
        let today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        let m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--; // Subtract a year if they haven't had their birthday yet this year
        }
        if (age < 13) {
            document.getElementById("bdateError").innerHTML = "You must be 13 years old or older.";
            isValid = false;
        }
    }

    let sexOptions = document.getElementsByName("sex");
    let isSexChecked = false;
    // We loop through the radio group to see if AT LEAST one is checked.
    for (let i = 0; i < sexOptions.length; i++) {
        if (sexOptions[i].checked) {
            isSexChecked = true;
        }
    }
    if (!isSexChecked) {
        document.getElementById("sexError").innerHTML = "Please select an option.";
        isValid = false;
    }

    let email = document.getElementById("email").value.trim();
    if (email.length === 0 || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Email must not be empty and needs an '@' and a dot.";
        isValid = false;
    }

    // SECTION 2: ACCOUNT DETAILS 

    let username = document.getElementById("username").value.trim();
    const lettersAndNumbers = /^[a-zA-Z0-9]+$/;
    // Here we check length first. We only use else if here because the rules are mutually exclusive for the same field.
    if (username.length < 8 || username.length > 20) {
        document.getElementById("userError").innerHTML = "Username must be 8-20 characters.";
        isValid = false;
    } else if (!lettersAndNumbers.test(username)) {
        document.getElementById("userError").innerHTML = "Username may only contain letters and numbers.";
        isValid = false;
    }

    let password = document.getElementById("password").value;
    if (password.length < 10) {
        document.getElementById("passError").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    } else if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Password needs an uppercase letter.";
        isValid = false;
    } else if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Password needs a lowercase letter.";
        isValid = false;
    } else if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML = "Password needs a digit.";
        isValid = false;
    }

    let confirmPass = document.getElementById("confirmPass").value;
    // We only check if they match using !== to make sure it's identical to the original password.
    if (confirmPass === "") {
        document.getElementById("confirmError").innerHTML = "Please confirm your password.";
        isValid = false;
    } else if (confirmPass !== password) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match exactly.";
        isValid = false;
    }

    // SECTION 3: TOPIC QUESTIONS
    
    let interest = document.getElementById("healthInterest").value;
    if (interest === "") {
        document.getElementById("topic1Error").innerHTML = "Please choose a primary goal.";
        isValid = false;
    }

    let habits = document.getElementsByName("habits");
    let isHabitChecked = false;
    // Another for loop! This flag variable checks if the user clicked at least one box.
    for (let i = 0; i < habits.length; i++) {
        if (habits[i].checked) {
            isHabitChecked = true;
        }
    }
    if (!isHabitChecked) {
        document.getElementById("topic2Error").innerHTML = "Please select at least one healthy habit.";
        isValid = false;
    }

    let favSnack = document.getElementById("favSnack").value.trim();
    if (favSnack.length === 0) {
        document.getElementById("topic3Error").innerHTML = "Don't leave your favorite snack blank, bro!";
        isValid = false;
    }

    // FINAL SUCCESS CHECK
    
    if (isValid === true) {
        document.getElementById("successMsg").innerHTML = "Yayy! Form submitted successfully! Welcome to the squad! 🌿";
    }

    return isValid;
}