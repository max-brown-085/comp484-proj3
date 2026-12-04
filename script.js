const testWrapper = document.querySelector(".test-wrapper");
const testArea = document.querySelector("#test-area");
let originText = document.querySelector("#origin-text p").innerHTML;
const theText = document.querySelector("#origin-text p");
const submitButton = document.querySelector("#submit");
const resetButton = document.querySelector("#reset");
const theTimer = document.querySelector(".timer");
const theLeaderboard = document.querySelector("#leaderboard");
const wpmDisplay = document.querySelector("#wpm");

//Variables needed for timer functionality
let timerRunning = false;
let timer = null;
let testFinished = false;

// Initialize the leaderboard from local storage or set default values
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || { times:["N/A","N/A","N/A"]};
updateLeaderboardDisplay();

//For wpm calculation
let charactersTyped = 0;



// Add leading zero to numbers 9 or below (purely for aesthetics):
//Formats hundredths of a second into a string with minutes, seconds, and hundredths
function formatTime(time){
    let minutes = Math.floor(time / 6000);
    let seconds = Math.floor((time % 6000) / 100);
    let hundredths = Math.floor((time % 100));
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${hundredths.toString().padStart(2, "0")}`;
}

//Converts time string into an integer representing hundredths of a second
function parseTime(timeString){
    const time = parseInt(timeString.split(':')[0]) * 6000 + parseInt(timeString.split(':')[1]) * 100 + parseInt(timeString.split('.')[1]);
    return time;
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
        let resumedTime = parseTime(theTimer.innerHTML);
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


//Save time to local storage if in top 3 times.
function submitTime() {
    if (!testFinished){
        return; // Do not submit if the test is not finished
    }

    const time = parseTime(theTimer.innerHTML);
    // Check if the time is better than any of the top 3 times
    for (let i = 0; i < leaderboard.times.length; i++) {
        if (leaderboard.times[i] === "N/A" || time < parseTime(leaderboard.times[i])) {
            leaderboard.times.splice(i, 0, formatTime(time)); // Add new time before this index
            leaderboard.times = leaderboard.times.slice(0, 3); // Keep only top 3 times
            localStorage.setItem("leaderboard", JSON.stringify(leaderboard));//Update stored leaderboard
            updateLeaderboardDisplay();
            break;
        }
    }
    resetTest(); // Reset the test after submission
}

// Update the leaderboard display:
//I hardcoded so I can use Strings First Second Third
function updateLeaderboardDisplay() {
    const first = theLeaderboard.querySelector("#first");
    const second = theLeaderboard.querySelector("#second");
    const third = theLeaderboard.querySelector("#third");
    first.innerHTML = `First: ${leaderboard.times[0] || "N/A"}`;
    second.innerHTML = `Second: ${leaderboard.times[1] || "N/A"}`;
    third.innerHTML = `Third: ${leaderboard.times[2] || "N/A"}`;
}

//Content randomization:
//Some random sentences for the test. One will be selected at random.
const textArray = [
    "The text to test.",
    "The quick brown fox jumps over the lazy dog.",
    "This is the third sentence in the random text array.",
    "It's hard thinking of a random sentence.",
    "This is sample text for the typing test."
]
function randomizeText(){
    //Random number between 0 and 4
    let randomIndex = Math.floor(Math.random() * 5);
    originText = textArray[randomIndex];
    theText.innerHTML = originText;
}
randomizeText(); // Randomize the text when the page loads

//Live Performance Metrics
//Words per minute calculation:
function updateWordsPerMinute() {
    charactersTyped += 1;
    let wpm = charactersTyped / 5 / (parseTime(theTimer.innerHTML) / 6000);

    // Update the WPM display
    if(isFinite(wpm)){
        wpmDisplay.innerHTML = `WPM: ${wpm.toFixed(2)}`;
    }
    else{
        wpmDisplay.innerHTML = "WPM: 0.00";
    }
    
    
}


// Reset everything:
function resetTest(){
    clearInterval(timer);
    timer = null;
    timerRunning = false;
    theTimer.innerHTML = formatTime(0);
    testArea.value = "";
    testWrapper.style.borderColor = "grey"; //Grey when test not active
    testFinished = false;
    randomizeText(); // Randomize the text for a new test
    charactersTyped = 0; // Reset character count for WPM calculation
    wpmDisplay.innerHTML = "WPM: 0.00"; // Reset WPM display
}

//Reset leaderboard times for testing
function resetLeaderboard() {
    leaderboard = { times: ["N/A", "N/A", "N/A"] };
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
    updateLeaderboardDisplay();
}
// resetLeaderboard();

// Event listeners for keyboard input and the reset button:
resetButton.addEventListener("click", resetTest);
submitButton.addEventListener("click", submitTime);
testArea.addEventListener("input", () => startTimer(0));
testArea.addEventListener("input", checkText);
testArea.addEventListener("input", updateWordsPerMinute);
