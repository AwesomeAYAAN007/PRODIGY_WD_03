const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let vsAI = false;

const winConditions = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

document.getElementById("pvpBtn").onclick = () => startGame(false);
document.getElementById("aiBtn").onclick = () => startGame(true);
document.getElementById("resetBtn").onclick = resetGame;

cells.forEach(cell => cell.addEventListener("click", handleClick));

function startGame(aiMode) {
    vsAI = aiMode;
    resetGame();
    gameActive = true;
    statusText.innerText = `Player ${currentPlayer}'s turn`;
}

function handleClick() {
    const index = this.dataset.index;

    if (board[index] !== "" || !gameActive) return;

    makeMove(index, currentPlayer);

    if (checkWinner()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `Player ${currentPlayer}'s turn`;

    if (vsAI && currentPlayer === "O") {
        setTimeout(aiMove, 500);
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].innerText = player;
}

function aiMove() {
    const emptyCells = board
        .map((val, idx) => val === "" ? idx : null)
        .filter(val => val !== null);

    const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex, "O");

    if (checkWinner()) return;

    currentPlayer = "X";
    statusText.innerText = "Player X's turn";
}

function checkWinner() {
    for (let condition of winConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            statusText.innerText = `Player ${board[a]} wins! 🎉`;
            gameActive = false;
            return true;
        }
    }

    if (!board.includes("")) {
        statusText.innerText = "It's a draw!";
        gameActive = false;
        return true;
    }
    return false;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => cell.innerText = "");
    currentPlayer = "X";
    gameActive = false;
    statusText.innerText = "Choose a mode to start";
}
