let secretNumber;
let attemptsLeft;

function startGame() {

    secretNumber = Math.floor(Math.random() * 10);

    attemptsLeft = 3;

    document.getElementById("message").textContent =
        "Detective Miller is waiting...";

    document.getElementById("guess").value = "";

    document.getElementById("restartButton").style.display = "none";

    document.getElementById("guess").disabled = false;

    updateAttempts();

    document.getElementById("mystery-number").textContent = "?";
}


function checkGuess() {

    const guess = Number(document.getElementById("guess").value);

    if (guess < 0 || guess > 9 || isNaN(guess)) {

        document.getElementById("message").textContent =
            "🔎 Detective's note: Enter a number between 0 and 9.";

        return;
    }


    attemptsLeft--;

    updateAttempts();


    if (guess === secretNumber) {

        document.getElementById("message").innerHTML =
            "🔓 <strong>SAFE UNLOCKED!</strong><br>" +
            "You cracked the code! Detective Miller can retrieve the evidence.";

        document.getElementById("mystery-number").textContent =
            secretNumber;

        document.getElementById("guess").disabled = true;

        document.getElementById("restartButton").style.display = "block";

        return;
    }


    if (attemptsLeft <= 0) {
    document.getElementById("message").textContent =
        "🔒 LOCKED! Detective Miller needs 10 seconds...";

    document.getElementById("guess").disabled = true;

    setTimeout(() => {
        startGame();
    }, 10000);

        return;
    }


    if (guess > secretNumber) {

        document.getElementById("message").textContent =
            " Too high. Detective's evidence suggests a smaller number.";
    }

    else {

        document.getElementById("message").textContent =
            " Too low. Detective's evidence suggests a larger number.";
    }

}


function updateAttempts() {

    const attempts = document.getElementById("attempts");

    attempts.innerHTML = "";

    for (let i = 0; i < attemptsLeft; i++) {

        attempts.innerHTML += "<span>♥</span>";
    }

}


function restartGame() {

    startGame();

}


startGame();