let count = 0;
const counterValueDisplay = document.getElementById('counter-value')
const btnIncrement = document.getElementById('btn-increment')
const btnDecrement = document.getElementById('btn-decrement')
const btnReset = document.getElementById('btn-reset')

function updateCounterDisplay() {
    counterValueDisplay.textContent = count;
}

btnIncrement.addEventListener("click", () => {
    count++;
    updateCounterDisplay();
});

btnDecrement.addEventListener("click", () => {
    if (count > 0) {
        count--;
        updateCounterDisplay();
    }
});

btnReset.addEventListener("click", () => {
    count = 0; 
    updateCounterDisplay();
});
