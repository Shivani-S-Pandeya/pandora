function runGame() {
  let guessNumber = 0;
  let guessString = "";
  let correct = false;
  let numTries = 0;
  const target = Math.floor(Math.random() * 100) + 1;
  do {
    guessString = prompt("Enter a number between 1-100");
    if (guessString === null) {
      return;
    }
    numTries++;
    guessNumber = parseInt(guessString);
    correct = checkGuess(guessNumber, target);
  } while (!correct);
  alert(
    `Congratulations! you guessed the right number \n Number of tries:  ${numTries}`
  );
}

function checkGuess(guessedNumber, targetNumber) {
  let correct = false;
  if (isNaN(guessedNumber)) {
    alert(`enter a valid number`);
  } else if (guessedNumber > 100 || guessedNumber < 1) {
    alert(`You are out of range`);
  } else if (guessedNumber > targetNumber) {
    alert(`Guess is too large`);
    return correct;
  } else if (guessedNumber < targetNumber) {
    alert(`Guess is small`);
  } else {
    correct = true;
  }
  return correct;
}
