let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

function timeToString(ms) {
  let date = new Date(ms);
  let hours = String(date.getUTCHours()).padStart(2, '0');
  let minutes = String(date.getUTCMinutes()).padStart(2, '0');
  let seconds = String(date.getUTCSeconds()).padStart(2, '0');
  let milliseconds = String(ms % 1000).padStart(3, '0');
  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function updateDisplay() {
  document.getElementById("timeDisplay").textContent = timeToString(elapsedTime);
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);
}

function pauseTimer() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(timerInterval);
}

function resetTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  elapsedTime = 0;
  updateDisplay();
  document.getElementById("laps").innerHTML = '';
}

function recordLap() {
  if (!isRunning) return;
  const lapTime = timeToString(elapsedTime);
  const lapElement = document.createElement('div');
  lapElement.className = 'lap-item';
  lapElement.textContent = `Lap: ${lapTime}`;
  document.getElementById("laps").prepend(lapElement);
}

updateDisplay();
