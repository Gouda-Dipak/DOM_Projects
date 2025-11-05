let randomNumber = parseInt(Math.random() * 100 + 1);
console.log("Random Number (1-100): " + randomNumber);
let inputValue = document.querySelector("#inputValue");
let submit = document.querySelector("#submit");
let prevGuess = document.querySelector("#pg");
let guessRem = document.querySelector("#gr");
let main = document.querySelector("main");

let guessCount = 0;
let maxGuesses = 10;
let playGame = true;

let p = document.createElement("p");


if (playGame) {
    submit.addEventListener("click", (e) => {
        e.preventDefault();
        // guessCount++;
        let guess = parseInt(inputValue.value);
        validateGuess(guess);
    });
}

function validateGuess(guess) {
    if (isNaN(guess)) {
        alert("Please enter a number");
    } else if (guess < 1 || guess > 100) {
        alert("Please enter a number between 1 and 100");
    } else {
        checkGuess(guess);
    }
}

function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage("Congratulations! You guessed the right number!");
        endGame();
    } else if (guess < randomNumber) {
        displayMessage("Your guess is too low!");
        updateGuess(guess);
    } else if (guess > randomNumber) {
        displayMessage("Your guess is too high!");
        updateGuess(guess);
    }

}

function updateGuess(guess) {
    if (guessCount >= 9) {
        guessCount++;
        prevGuess.innerHTML += `${guess}, `;
        guessRem.innerHTML = `${maxGuesses - guessCount}`;
        displayMessage(`Game Over! The number was ${randomNumber}`);
        endGame();
    }
    else {
        guessCount++;
        inputValue.value = "";
        prevGuess.innerHTML += `${guess}, `;
        guessRem.innerHTML = `${maxGuesses - guessCount}`;
    }
}

function displayMessage(message) {
    p.innerHTML = `<h1>${message}</h1>`;
    main.appendChild(p);
}

function endGame() {
    inputValue.value = "";
    inputValue.disabled = true;
    submit.disabled = true;
    playGame = false;
    startGame();
}

function startGame() {

    let h1 = document.createElement("h1");
    h1.innerHTML = "Start New Game";
    h1.setAttribute("id", "newGame");
    h1.style.cursor = "pointer";
    main.appendChild(h1);
    let newGame = document.querySelector("#newGame");
    newGame.addEventListener("click", (e) => {
        randomNumber = parseInt(Math.random() * 100 + 1);
        inputValue.disabled = false;
        submit.disabled = false;
        guessCount = 0;
        prevGuess.innerHTML = "";
        guessRem.innerHTML = `${maxGuesses}`;
        p.innerHTML = "";
        main.removeChild(h1);
        playGame = true;
    });
}