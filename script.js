let secretNumber;
let attemptsLeft;

function startGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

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

    if (guess < 1 || guess > 100 || !guess) {

        document.getElementById("message").textContent =
            "🔎 Detective's note: Enter a number between 1 and 100.";

        return;
    }


    attemptsLeft--;

    updateAttempts();


    if (guess === secretNumber) {

        document.getElementById("message").innerHTML =
            "🔓 <strong>SAFE UNLOCKED!</strong><br>" +
            "You cracked the code! Detective Miller can retrieve the evidence. ⭐";

        document.getElementById("mystery-number").textContent =
            secretNumber;

        document.getElementById("guess").disabled = true;

        document.getElementById("restartButton").style.display = "block";

        return;
    }


    if (attemptsLeft === 0) {

        document.getElementById("message").innerHTML =
            "🔒 <strong>SAFE LOCKED.</strong><br>" +
            "You've used all three attempts. The final number was " +
            secretNumber +
            ". Case failed.";

        document.getElementById("mystery-number").textContent =
            secretNumber;

        document.getElementById("guess").disabled = true;

        document.getElementById("restartButton").style.display = "block";

        return;
    }


    if (guess > secretNumber) {

        document.getElementById("message").textContent =
            "🔎 Too high. Detective's evidence suggests a smaller number.";
    }

    else {

        document.getElementById("message").textContent =
            "🔎 Too low. Detective's evidence suggests a larger number.";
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