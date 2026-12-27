let gameActive = false;
let timeRemaining = 30;
let clickCount = 0;
let currentMeter = 0;
let maxMeter = 0;
let timerInterval = null;
let userId = null;
let userRecord = 0;

const gameButton = document.getElementById('gameButton');
const resetButton = document.getElementById('resetButton');
const timerDisplay = document.getElementById('timer');
const meterFill = document.getElementById('meterFill');
const meterValue = document.getElementById('meterValue');
const resultDiv = document.getElementById('result');
const finalScoreDisplay = document.getElementById('finalScore');
const recordUpdateDisplay = document.getElementById('recordUpdate');
const userRecordDisplay = document.getElementById('userRecord');

const MAX_METER = 100;
const METER_INCREASE_PER_CLICK = 15;

// Initialize user and load data
function initializeUser() {
    userId = localStorage.getItem('userId');
    
    if (!userId) {
        userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('userId', userId);
    }
    
    userRecord = parseInt(localStorage.getItem('userRecord_' + userId) || '0');
    userRecordDisplay.textContent = userRecord;
}

function updateMeter(amount) {
    currentMeter = Math.min(currentMeter + amount, MAX_METER);
    maxMeter = Math.max(maxMeter, currentMeter);
    
    const percentage = (currentMeter / MAX_METER) * 100;
    meterFill.style.height = percentage + '%';
    meterValue.textContent = Math.floor(currentMeter);
}

function resetMeter() {
    currentMeter = 0;
    meterFill.style.height = '0%';
    meterValue.textContent = '0';
}

gameButton.addEventListener('click', () => {
    if (!gameActive) {
        startGame();
    } else {
        clickCount++;
        updateMeter(METER_INCREASE_PER_CLICK);
    }
});

resetButton.addEventListener('click', () => {
    if (!gameActive) {
        resetMeter();
        maxMeter = 0;
        resultDiv.style.display = 'none';
    }
});

function startGame() {
    gameActive = true;
    clickCount = 0;
    maxMeter = 0;
    timeRemaining = 30;
    resetMeter();
    gameButton.textContent = 'HIT!';
    gameButton.disabled = false;
    resetButton.disabled = true;
    resultDiv.style.display = 'none';
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.textContent = timeRemaining;
        
        if (timeRemaining <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    gameActive = false;
    clearInterval(timerInterval);
    gameButton.disabled = true;
    gameButton.textContent = 'START';
    resetButton.disabled = false;
    
    // Update high score if needed
    if (maxMeter > userRecord) {
        userRecord = maxMeter;
        localStorage.setItem('userRecord_' + userId, userRecord);
        userRecordDisplay.textContent = userRecord;
        recordUpdateDisplay.textContent = '🎉 New Record!';
        recordUpdateDisplay.style.color = '#ff6b6b';
    } else {
        recordUpdateDisplay.textContent = `Your record: ${userRecord}`;
        recordUpdateDisplay.style.color = '#764ba2';
    }
    
    finalScoreDisplay.textContent = Math.floor(maxMeter);
    resultDiv.style.display = 'block';
    
    timerDisplay.textContent = '30';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeUser);
