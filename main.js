let secondsInput = document.getElementById('secondsInput');
let startBtn = document.getElementById('startBtn');
let pauseBtn = document.getElementById('pauseBtn');
let resetBtn = document.getElementById('resetBtn');
let display = document.getElementById('display');

let countdown;
let remainingSeconds = 0;
let isPaused = false;

function updateDisplay(seconds) {
  let mins = Math.floor(seconds / 60);
  let secs = seconds % 60;
  display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startTimer() {
  if (!isPaused) {
    remainingSeconds = parseInt(secondsInput.value);
    if (isNaN(remainingSeconds) || remainingSeconds <= 0) {
      alert("Inserisci un numero valido di secondi.");
      return;
    }
    secondsInput.disabled = true;
  }

  countdown = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      updateDisplay(remainingSeconds);
    } else {
      clearInterval(countdown);
      isPaused = false;
      secondsInput.disabled = false;
    }
  }, 1000);

  isPaused = false;
}

function pauseTimer() {
  clearInterval(countdown);
  isPaused = true;
}

function resetTimer() {
  clearInterval(countdown);
  remainingSeconds = 0;
  isPaused = false;
  secondsInput.value = '';
  secondsInput.disabled = false;
  updateDisplay(0);
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
