let sessionTime = 25;
let breakTime = 5;

let currentTime = sessionTime * 60;
let isRunning = false;
let isSession = true;
let timer;

const timeDisplay = document.getElementById("time");
const modeDisplay = document.getElementById("mode");

const sessionValue = document.getElementById("session-value");
const breakValue = document.getElementById("break-value");

const sessionPlus = document.getElementById("session-plus");
const sessionMinus = document.getElementById("session-minus");

const breakPlus = document.getElementById("break-plus");
const breakMinus = document.getElementById("break-minus");

function updateDisplay() {

  let minutes = Math.floor(currentTime / 60);
  let seconds = currentTime % 60;

  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  timeDisplay.innerText = `${minutes}:${seconds}`;
}

sessionPlus.onclick = () => {

  sessionTime++;
  sessionValue.innerText = sessionTime;

  if(!isRunning && isSession){

    currentTime = sessionTime * 60;
    updateDisplay();
  }
};

sessionMinus.onclick = () => {

  if(sessionTime > 0){

    sessionTime--;
    sessionValue.innerText = sessionTime;

    if(!isRunning && isSession){

      currentTime = sessionTime * 60;
      updateDisplay();
    }
  }
};

breakPlus.onclick = () => {

  breakTime++;
  breakValue.innerText = breakTime;
};

breakMinus.onclick = () => {

  if(breakTime > 0){

    breakTime--;
    breakValue.innerText = breakTime;
  }
};

document.getElementById("start").onclick = () => {

  if(isRunning) return;

  isRunning = true;

  sessionPlus.disabled = true;
  sessionMinus.disabled = true;
  breakPlus.disabled = true;
  breakMinus.disabled = true;

  timer = setInterval(() => {

    if(currentTime > 0){

      currentTime--;
      updateDisplay();

    } else {

      if(isSession){

        isSession = false;
        modeDisplay.innerText = "Break";
        currentTime = breakTime * 60;

      } else {

        isSession = true;
        modeDisplay.innerText = "Session";
        currentTime = sessionTime * 60;
      }
    }

  },1000);
};

document.getElementById("reset").onclick = () => {

  clearInterval(timer);

  isRunning = false;
  isSession = true;

  currentTime = sessionTime * 60;

  modeDisplay.innerText = "Session";

  updateDisplay();

  sessionPlus.disabled = false;
  sessionMinus.disabled = false;
  breakPlus.disabled = false;
  breakMinus.disabled = false;
};

updateDisplay();