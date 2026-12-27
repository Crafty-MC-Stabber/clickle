let gameActive = false;
let timeRemaining = 30;
let currentPower = 0;
let maxPowerReached = 0;
let timerInterval = null;
let decayInterval = null;

const gameButton = document.getElementById('gameButton');
const resetButton = document.getElementById('resetButton');
const timerDisplay = document.getElementById('timer');
const meterFill = document.getElementById('meterFill');
const powerDisplay = document.getElementById('powerDisplay');
const resultDiv = document.getElementById('result');
const finalScoreDisplay = document.getElementById('finalScore');
const recordUpdateDisplay = document.getElementById('recordUpdate');

const MAX_POWER = 100;
const POWER_PER_CLICK = 10;

function decayPower() {
    if (gameActive && currentPower > 0) {
        currentPower = Math.max(0, currentPower - 0.02);
        updateMeterDisplay();
    }
}

function initializeUser() {
    const userId = localStorage.getItem('userId');
    if (!userId) {
        const newUserId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('userId', newUserId);
    }
}

function updateMeterDisplay() {
    const percentage = (currentPower / MAX_POWER) * 100;
    meterFill.style.height = percentage + '%';
    powerDisplay.textContent = Math.floor(currentPower);
}

function decayPower() {
    if (gameActive && currentPower > 0) {
        currentPower = Math.max(0, currentPower - DECAY_PER_SECOND);
        updateMeterDisplay();
    }
}

function handleClick() {
    if (!gameActive) {
        startGame();
    } else {
        currentPower = Math.min(currentPower + POWER_PER_CLICK, MAX_POWER);
        maxPowerReached = Math.max(maxPowerReached, currentPower);
        updateMeterDisplay();
    }
}

gameButton.addEventListener('click', handleClick);

resetButton.addEventListener('click', () => {
    if (!gameActive) {
        currentPower = 0;
        maxPowerReached = 0;
        updateMeterDisplay();
        resultDiv.style.display = 'none';
    }
});

function startGame() {
    gameActive = true;
    currentPower = 0;
    maxPowerReached = 0;
    timeRemaining = 30;
    updateMeterDisplay();
    gameButton.textContent = 'HIT!';
    gameButton.disabled = false;
    resetButton.disabled = true;
    resultDiv.style.display = 'none';
    
    // Start decay interval - runs every 10ms
    decayInterval = setInterval(decayPower, 10);
    
    // Start game timer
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
    clearInterval(decayInterval);
    gameButton.disabled = true;
    gameButton.textContent = 'START';
    resetButton.disabled = false;
    
    recordUpdateDisplay.textContent = `Max power reached: ${Math.floor(maxPowerReached)}`;
    recordUpdateDisplay.style.color = '#764ba2';
    
    finalScoreDisplay.textContent = Math.floor(maxPowerReached);
    resultDiv.style.display = 'block';
    
    timerDisplay.textContent = '30';
}

document.addEventListener('DOMContentLoaded', initializeUser);
