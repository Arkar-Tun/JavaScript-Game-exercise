// 1.Getting elements from html(DOM)
const cards = document.querySelectorAll('.card');
const statusText = document.getElementById('status-text');
const winnerMsg = document.getElementById('winner-msg');

// 2.Random number function for computermove
function getComputerMove() {
    const moves = ["ROCK", "PAPER", "SCISSORS"];
    let index = Math.floor(Math.random() * 3);
    return moves[index];
}

// 3. Check result function
function checkWinner(playerMove, computerMove) {
    if (playerMove === computerMove) {
        return "It's a tie!";
    }

    switch (playerMove) {
        case "ROCK":
            return (computerMove === "SCISSORS") ? "You win!" : "Computer wins!";
        case "PAPER":
            return (computerMove === "ROCK") ? "You win!" : "Computer wins!";
        case "SCISSORS":
            return (computerMove === "PAPER") ? "You win!" : "Computer wins!";
        default:
            return "";
    }
}

// Score Variables
let playerScore = 0;
let computerScore = 0;


cards.forEach(card => {
    card.addEventListener('click', () => {
        // after reaching 5points limited
        if (playerScore === 5 || computerScore === 5) return;

        const playerMove = card.querySelector('h2').innerText.toUpperCase();
        const computerMove = getComputerMove();
        const result = checkWinner(playerMove, computerMove);

        // 2. Increasing score
        if (result === "You win!") {
            playerScore++;
        } else if (result === "Computer wins!") {
            computerScore++;
        }

        // 3. Shown score on screen
        statusText.innerText = `Score - You: ${playerScore} | Computer: ${computerScore}`;
        winnerMsg.innerText = `You chose ${playerMove}, Computer chose ${computerMove}. ${result}`;

        // 4.Check if limit reached
        if (playerScore === 5) {
            winnerMsg.innerText = "Game Over: You are the Ultimate Champion! 🏆";
            winnerMsg.style.color = "green";
        } else if (computerScore === 5) {
            winnerMsg.innerText = "Game Over: Computer won the match! 🤖";
            winnerMsg.style.color = "red";
        }
    });
});