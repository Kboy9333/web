const SECRET_CODE = 2359;

const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
const tryAgainButton = document.getElementById("tryAgainButton");
const passwordInput = document.getElementById("passwordInput");
const instructionLabel = document.getElementById("instructionLabel");

let chanceRemaining = 3;
let hasWon = false;

// Get saved chances (bonus)
let savedChances = localStorage.getItem("w8-cadt-chances");
if (savedChances !== null) {
  chanceRemaining = Number(savedChances);
}
if (localStorage.getItem("w8-cadt-won") === "true") {
  hasWon = true;
}

function hide(element) {
  element.style.display = "none";
}

function show(element) {
  element.style.display = "block";
}

function showGame() {
  hide(lostView);
  hide(wonView);
  show(passwordView);
  passwordInput.value = "";
  instructionLabel.textContent = "Enter your code (" + chanceRemaining + " chances left)";
}

function showWin() {
  hide(passwordView);
  hide(lostView);
  show(wonView);
}

function showLost() {
  hide(passwordView);
  hide(wonView);
  show(lostView);
  if (chanceRemaining === 0) {
    hide(tryAgainButton);
  } else {
    show(tryAgainButton);
    tryAgainButton.textContent = "Try again (" + chanceRemaining + " chances left)";
  }
}

function handleCheck() {
  if (chanceRemaining === 0 || hasWon) {
    return;
  }

  let passwordEntered = passwordInput.value;

  if (passwordEntered === String(SECRET_CODE)) {
    hasWon = true;
    localStorage.setItem("w8-cadt-won", "true");
    showWin();
  } else {
    chanceRemaining--;
    localStorage.setItem("w8-cadt-chances", chanceRemaining);
    showLost();
  }
}

function handleEnterPassword(event) {
  if (event.key === "Enter") {
    handleCheck();
  }
}

checkButton.addEventListener("click", handleCheck);
tryAgainButton.addEventListener("click", showGame);
passwordInput.addEventListener("keydown", handleEnterPassword);

// Restore the game after refresh
if (hasWon) {
  showWin();
} else if (chanceRemaining === 0) {
  showLost();
} else {
  showGame();
}
