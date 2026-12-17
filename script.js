const clothes = ["villaine", "vainags", "sakta", "josta", "left-pastala", "right-pastala"];
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const symbols = document.getElementsByClassName("symbol");

let remaining = [];     
let current;           
let word = "";
let guessedLetters = [];
let mistakes = 0;
let score = 0;
let roundOver = false;

function makeKeyboard() {
  const keyboard = document.getElementById("keyboard");
  for (let i = 0; i < alphabet.length; i++) {
    const button = document.createElement("button");
    button.textContent = alphabet[i];
    button.id = "key-" + alphabet[i];
    button.addEventListener("click", clickLetter);
    keyboard.appendChild(button);
  }
}

function clickLetter(event) {
  guess(event.target.textContent);
}

function pressKey(event) {
  const letter = event.key.toUpperCase();
  const gameIsOpen = !document.getElementById("game").classList.contains("hidden");
  if (gameIsOpen && !event.ctrlKey && !event.metaKey && letter.length === 1 && alphabet.includes(letter)) {
    guess(letter);
  }
}

function newGame() {
  remaining = [];
  for (let i = 0; i < symbols.length; i++) {
    remaining.push(symbols[i]);
  }
  score = 0;
  newRound();
}

function newRound() {
  if (remaining.length === 0) {
    newGame();
    return;
  }
  const number = Math.floor(Math.random() * remaining.length);
  current = remaining[number];
  remaining.splice(number, 1);
  word = current.getAttribute("data-word");

  guessedLetters = [];
  mistakes = 0;
  roundOver = false;

  for (let i = 0; i < alphabet.length; i++) {
    const button = document.getElementById("key-" + alphabet[i]);
    button.disabled = false;
    button.classList.remove("right");
    button.classList.remove("wrong");
  }

  const girl = document.getElementById("girl");
  girl.classList.remove("animate__animated");
  girl.classList.remove("animate__tada");
  girl.classList.remove("animate__repeat-3");

  for (let i = 0; i < clothes.length; i++) {
    document.getElementById(clothes[i]).classList.remove("lost");
    document.getElementById(clothes[i] + "-name").classList.remove("lost");
  }

  for (let i = 0; i < symbols.length; i++) {
    symbols[i].classList.add("hidden");
  }
  document.getElementById("context").classList.add("hidden");
  document.getElementById("hint").classList.add("hidden");

  document.getElementById("next-btn").disabled = true;
  document.getElementById("next-btn").textContent = "Next word";
  document.getElementById("status").textContent = "Pick a letter or type on your keyboard.";
  showProgress();
  showWord();
}

function showProgress() {
  const number = symbols.length - remaining.length;
  document.getElementById("progress").textContent =
    "Symbol " + number + " of " + symbols.length + ". Guessed: " + score;
}

function showWord() {
  const wordBox = document.getElementById("word");
  wordBox.textContent = "";
  const parts = word.split(" ");

  for (let i = 0; i < parts.length; i++) {
    const part = document.createElement("div");
    part.className = "word-part";

    for (let j = 0; j < parts[i].length; j++) {
      const letter = parts[i][j];
      const box = document.createElement("span");
      box.className = "letter";

      if (guessedLetters.includes(letter)) {
        box.textContent = letter;
      } else if (roundOver) {
        box.textContent = letter;
        box.classList.add("missed");
      }
      part.appendChild(box);
    }
    wordBox.appendChild(part);
  }
}

function guess(letter) {
  if (roundOver || guessedLetters.includes(letter)) {
    return;
  }
  guessedLetters.push(letter);

  const button = document.getElementById("key-" + letter);
  button.disabled = true;

  if (word.includes(letter)) {
    button.classList.add("right");
    document.getElementById("status").textContent = "Yes, there is " + letter + ".";
  } else {
    button.classList.add("wrong");
    loseClothing();
  }

  if (isWordGuessed()) {
    endRound(true);
  } else if (mistakes === clothes.length) {
    endRound(false);
  }
  showWord();
}

function loseClothing() {
  const name = clothes[mistakes];
  document.getElementById(name).classList.add("lost");
  document.getElementById(name + "-name").classList.add("lost");
  mistakes = mistakes + 1;
  const left = clothes.length - mistakes;
  document.getElementById("status").textContent = "Wrong letter. Mistakes left: " + left;
}

function isWordGuessed() {
  for (let i = 0; i < word.length; i++) {
    if (word[i] !== " " && !guessedLetters.includes(word[i])) {
      return false;
    }
  }
  return true;
}

function endRound(won) {
  roundOver = true;
  let message = "Out of guesses! Only her shirt and skirt are left.";

  if (won) {
    score = score + 1;
    message = "Correct!";
    const girl = document.getElementById("girl");
    girl.classList.add("animate__animated");
    girl.classList.add("animate__tada");
    girl.classList.add("animate__repeat-3");
  }

  if (remaining.length === 0) {
    message = message + " You guessed " + score + " of " + symbols.length + " symbols!";
    document.getElementById("next-btn").textContent = "Play again";
  }

  document.getElementById("status").textContent = message;
  document.getElementById("next-btn").disabled = false;
  current.classList.remove("hidden");
  document.getElementById("context").classList.remove("hidden");
  showProgress();
}

function showHint() {
  const hint = document.getElementById("hint");
  hint.textContent = current.getAttribute("data-hint");
  hint.classList.remove("hidden");
}

function showGame() {
  document.getElementById("game").classList.remove("hidden");
  document.getElementById("cuisine").classList.add("hidden");
  document.getElementById("tab-game").classList.add("active");
  document.getElementById("tab-cuisine").classList.remove("active");
}

function showCuisine() {
  document.getElementById("cuisine").classList.remove("hidden");
  document.getElementById("game").classList.add("hidden");
  document.getElementById("tab-cuisine").classList.add("active");
  document.getElementById("tab-game").classList.remove("active");
}

document.getElementById("hint-btn").addEventListener("click", showHint);
document.getElementById("next-btn").addEventListener("click", newRound);
document.getElementById("reset-btn").addEventListener("click", newGame);
document.getElementById("tab-game").addEventListener("click", showGame);
document.getElementById("tab-cuisine").addEventListener("click", showCuisine);
document.addEventListener("keydown", pressKey);

makeKeyboard();
newGame();
