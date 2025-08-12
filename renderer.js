// front-end; runs in browser window

let timeLeft = 0;
let timerInterval = null;
let isRunning = false;
let hasStarted = false;

const timerDisplay = document.getElementById('timer');
const startPauseBtn = document.getElementById('startPauseBtn');
const resetBtn = document.getElementById('resetBtn');

const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');

function showAlert(message, type = 'warning') {
  const alertContainer = document.getElementById('alert-container');
  const alert = document.createElement('div');

  alert.className = `alert alert-${type} alert-dismissible fade show`;
  alert.role = 'alert';

  alertContainer.appendChild(alert);
}

function formatTime(seconds) {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(timeLeft);
}

function enableScrollInput(input, max = 99) {
  input.addEventListener('wheel', (e) => {
    e.preventDefault();
    const step = 1;
    const direction = e.deltaY < 0 ? step : -step;
    const min = parseInt(input.min) || 0;
    const newVal = (parseInt(input.value) || 0) + direction;
    input.value = Math.min(max, Math.max(min, newVal));
  });
}

// Apply to each field
enableScrollInput(hoursInput, 999);
enableScrollInput(minutesInput, 999);
enableScrollInput(secondsInput, 999);

function clampInputValue(input) {
  input.addEventListener('input', () => {
    let value = parseInt(input.value);
    if (isNaN(value)) {
      input.value = '';
    } else {
      input.value = Math.max(0, value); 
    }
  });
}

[hoursInput, minutesInput, secondsInput].forEach(clampInputValue);

function startPauseTimer() {
  if (!hasStarted) {
    let hrs = parseInt(hoursInput.value) || 0;
    let mins = parseInt(minutesInput.value) || 0;
    let secs = parseInt(secondsInput.value) || 0;

    mins += Math.floor(secs / 60);
    secs = secs % 60;

    hrs += Math.floor(mins / 60);
    mins = mins % 60;

    timeLeft = hrs * 3600 + mins * 60 + secs;

    hoursInput.value = hrs;
    minutesInput.value = mins;
    secondsInput.value = secs;

    if (timeLeft <= 0) {
      alert("Please enter a time greater than 0."); // alert
      return;
    }

    hasStarted = true;
    resetBtn.style.display = 'inline-block';
    document.getElementById('input-area').style.display = 'none';
    timerDisplay.style.display = 'block'; 
    updateDisplay();
  }

  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    startPauseBtn.textContent = 'Resume';
  } else {
    isRunning = true;
    startPauseBtn.textContent = 'Pause';

    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
      } else {
        clearInterval(timerInterval);
        isRunning = false;
        startPauseBtn.textContent = 'Start';
        alert("Time's up!"); // alert
        resetTimer();
      }
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  hasStarted = false;
  timeLeft = 0;

  startPauseBtn.textContent = 'Start';
  resetBtn.style.display = 'none';
  updateDisplay();

  // Optional: clear input fields
  hoursInput.value = '';
  minutesInput.value = '';
  secondsInput.value = '';
  
  // Show input area again and hide timer
  document.getElementById('input-area').style.display = 'block';
  timerDisplay.style.display = 'none';
}

// Events
startPauseBtn.addEventListener('click', startPauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initial display
updateDisplay();

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('close-btn').addEventListener('click', () => {
    window.electronAPI.close();
  });
});