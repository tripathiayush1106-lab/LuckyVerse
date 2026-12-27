let luckyNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let score = 100;
let gameOver = false;

const maxAttempts = 7;

function checkGuess() {
    if (gameOver) return;

    const input = document.getElementById("guessInput");
    const guess = Number(input.value);
    const message = document.getElementById("message");

    if (input.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 || guess > 100) {
        message.innerText = "⚠️ Enter a number from 1 to 100!";
        return;
    }

    attempts++;

    score = Math.max(0, 100 - (attempts - 1) * 15);

    document.getElementById("attempts").innerText = attempts;
    document.getElementById("score").innerText = score;

    if (guess === luckyNumber) {
        message.innerText = "🎉 JACKPOT! YOU WON! 🏆";
        gameOver = true;

        document.querySelector(".number-box").innerText = luckyNumber;
        document.getElementById("game").classList.add("winner");

        celebrate();
    }
    else if (guess < luckyNumber) {
        message.innerText = "⬆️ Too low! Go higher! 😅";
    }
    else {
        message.innerText = "⬇️ Too high! Go lower! 🤔";
    }

    if (!gameOver && attempts >= maxAttempts) {
        message.innerText = "😢 Game Over! Number was " + luckyNumber;
        gameOver = true;
        document.querySelector(".number-box").innerText = luckyNumber;
    }

    input.value = "";
}

function celebrate() {
    const container = document.getElementById("confetti");

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor =
            ["#ffcc00", "#ff4d9d", "#7c4dff",
             "#00e5ff", "#00e676"][Math.floor(Math.random() * 5)];

        piece.style.animationDelay = Math.random() * 2 + "s";

        container.appendChild(piece);

        setTimeout(() => piece.remove(), 5000);
    }
}

function restartGame() {
    luckyNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    score = 100;
    gameOver = false;

    document.getElementById("attempts").innerText = 0;
    document.getElementById("score").innerText = 100;
    document.getElementById("message").innerText =
        "🍀 Make your first guess!";

    document.getElementById("guessInput").value = "";
    document.querySelector(".number-box").innerText = "?";
    document.getElementById("game").classList.remove("winner");
}