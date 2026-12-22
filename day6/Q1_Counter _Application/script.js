
// Initial counter value
let count = 0;


// Get HTML elements
const counterDisplay = document.getElementById("count");

const positiveValue = document.getElementById("positiveValue");

const negativeValue = document.getElementById("negativeValue");

const zeroValue = document.getElementById("zeroValue");


// Get buttons
const incrementBtn = document.getElementById("increment");

const decrementBtn = document.getElementById("decrement");

const resetBtn = document.getElementById("reset");


// Function to update counter
function updateCounter() {

    // Display main counter
    counterDisplay.textContent = count;


    // Change main counter color
    if (count > 0) {

        counterDisplay.style.color = "green";

    }
    else if (count < 0) {

        counterDisplay.style.color = "red";

    }
    else {

        counterDisplay.style.color = "black";

    }


    // Update Positive Value Card
    if (count > 0) {

        positiveValue.textContent = count;

    }
    else {

        positiveValue.textContent = 0;

    }


    // Update Negative Value Card
    if (count < 0) {

        negativeValue.textContent = count;

    }
    else {

        negativeValue.textContent = 0;

    }


    // Update Zero Value Card
    if (count === 0) {

        zeroValue.textContent = 0;

    }
    else {

        zeroValue.textContent = 0;

    }

}


// Increment Button
incrementBtn.addEventListener("click", function() {

    count++;

    updateCounter();

});


// Decrement Button
decrementBtn.addEventListener("click", function() {

    count--;

    updateCounter();

});


// Reset Button
resetBtn.addEventListener("click", function() {

    count = 0;

    updateCounter();

});


// Display initial value
updateCounter();
