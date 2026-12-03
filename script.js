const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");


// Add leading zero to numbers 9 or below (purely for aesthetics):
function padding(number){
    number = number.toString();
    number.padStart(2, "0");
    return number;
}

// Run a standard minute/second/hundredths timer:

const startDate = new Date();
let elapsedTime = new Date() - startDate;

// Match the text entered with the provided text on the page:


// Start the timer:


// Reset everything:


// Event listeners for keyboard input and the reset button:
