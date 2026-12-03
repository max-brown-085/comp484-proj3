const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
const originText = document.querySelector("#origin-text p").innerHTML;
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");
let timerRunning = false;
let timer = null;
let testFinished = false;

// Add leading zero to numbers 9 or below (purely for aesthetics):
//Formats hundredths of a second into a string with minutes, seconds, and hundredths
function formatTime(time){
    let minutes = Math.floor(time / 6000);
    let seconds = Math.floor((time % 6000) / 100);
    let hundredths = Math.floor((time % 100));
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${hundredths.toString().padStart(2, "0")}`;
}

// Run a standard minute/second/hundredths timer:
function startTimer(time){
    //Makes sure timer is not already running
    if (timerRunning || testFinished) {
        return;
    }
    timerRunning = true;
    //Updates timer every 10 milliseconds
    timer = setInterval(() => {
        time += 1;
        theTimer.innerHTML = formatTime(time);
    }, 10);
}
// Match the text entered with the provided text on the page:
function checkText(){
    //Resumes timer if user types after finishing
    if(testFinished && testArea.value !== originText){
        testFinished = false;
        //Reads timer and startes from this value
        const resumedTime = parseInt(theTimer.innerHTML.split(':')[0]) * 6000 + parseInt(theTimer.innerHTML.split(':')[1]) * 100 + parseInt(theTimer.innerHTML.split('.')[1]);
        startTimer(resumedTime);

    }
    if (testArea.value === originText) {
        clearInterval(timer);
        timerRunning = false;
        testFinished = true;
        testWrapper.style.borderColor = "#429890"; //Green when correct and finished
    }
    else if (originText.startsWith(testArea.value)) {
        testWrapper.style.borderColor = "#65CCf3"; //Blue when correct so far
    }
    else {
        testWrapper.style.borderColor = "#E95D0F"; //Orange when incorrect
    }

}

// Start the timer:
//Is covered in starTimer function and event listeners


// Reset everything:
function resetTest(){
    clearInterval(timer);
    timer = null;
    timerRunning = false;
    theTimer.innerHTML = formatTime(0);
    testArea.value = "";
    testWrapper.style.borderColor = "grey"; //Grey when test not active
    testFinished = false;
}

// Event listeners for keyboard input and the reset button:
resetButton.addEventListener("click", resetTest);
testArea.addEventListener("input", () => startTimer(0));
testArea.addEventListener("input", checkText);