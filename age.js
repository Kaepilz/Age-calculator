// Get HTML elements by their IDs
const btnEl = document.getElementById("btn");
const birthdayEl = document.getElementById("birthday");
const resultEl = document.getElementById("result");



// Function to calculate age
function calculateAge() {
    // Get the birthday input value (fixing the property name)
    const birthdayValue = birthdayEl.value;
    if (birthdayValue === "") {
        // Alert if the input is empty
        alert("Please enter your birthday");
    } else {
        // Calculate age and update the result
        const age = getAge(birthdayValue);
        resultEl.innerText = `Your age is ${age} ${age > 1 ? "years" : "year"} old`; // Added space before "old";
        resultEl.style.display = "block";
    }
}

// Function to get age from the birthday value
function getAge(birthdayValue) {
    const currentDate = new Date(); // Get the current date
    const birthdayDate = new Date(birthdayValue); // Convert birthday to a date object
    let age = currentDate.getFullYear() - birthdayDate.getFullYear(); // Calculate initial age

    // Calculate the month difference
    const month = currentDate.getMonth() - birthdayDate.getMonth();
    // If birthday hasn't occurred this year yet, subtract one from age
    if (month < 0 || (month === 0 && currentDate.getDate() < birthdayDate.getDate())) {
        age--;
    }
    return age; // Return the calculated age
}

// Add event listener for the button click (fixed the syntax here)
btnEl.addEventListener("click", calculateAge);
