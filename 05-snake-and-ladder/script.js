const boardEl = document.getElementById("board");
const rollBtn = document.getElementById("rollBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");

const ladders = { 4: 25, 13: 46, 33: 49, 42: 63, 50: 69 };
const snakes = { 27: 5, 40: 3, 54: 31, 66: 45, 89: 53, 99: 41 };

let positions = [1, 1];
let currentPlayer = 0;
let gameOver = false;

function buildBoard() {
  boardEl.innerHTML = "";
  for (let row = 9; row >= 0; row--) {
    for (let col = 0; col < 10; col++) {
      const actualCol = row % 2 === 0 ? col : 9 - col;
      const num = row * 10 + actualCol + 1;

      const cell = document.createElement("div");
      cell.className = "cell";
      cell.id = "cell-" + num;

      if (ladders[num]) cell.classList.add("ladder");
      if (snakes[num]) cell.classList.add("snake");

      const label = document.createElement("span");
      label.textContent = num;
      cell.appendChild(label);

      if (ladders[num]) {
        const info = document.createElement("small");
        info.textContent = "L→" + ladders[num];
        cell.appendChild(info);
      } else if (snakes[num]) {
        const info = document.createElement("small");
        info.textContent = "S→" + snakes[num];
        cell.appendChild(info);
      }

      const tokens = document.createElement("div");
      tokens.className = "tokens";
      cell.appendChild(tokens);

      boardEl.appendChild(cell);
    }
  }
  renderPlayers();
}

function renderPlayers() {
  document.querySelectorAll(".tokens").forEach((el) => {
    el.innerHTML = "";
  });

  positions.forEach((pos, idx) => {
    const cell = document.getElementById("cell-" + pos);
    const token = document.createElement("div");
    token.className = "token p" + (idx + 1);
    cell.querySelector(".tokens").appendChild(token);
  });
}

function rollDice() {
  if (gameOver) return;

  const dice = Math.floor(Math.random() * 6) + 1;
  let nextPos = positions[currentPlayer] + dice;
  let message = `Player ${currentPlayer + 1} rolled ${dice}`;

  if (nextPos > 100) {
    message += " (need exact roll to reach 100).";
  } else {
    if (ladders[nextPos]) {
      nextPos = ladders[nextPos];
      message += ` and climbed a ladder to ${nextPos}!`;
    } else if (snakes[nextPos]) {
      nextPos = snakes[nextPos];
      message += ` and hit a snake down to ${nextPos}!`;
    } else {
      message += ` and moved to ${nextPos}.`;
    }
    positions[currentPlayer] = nextPos;
  }

  renderPlayers();

  if (positions[currentPlayer] === 100) {
    statusEl.textContent = `Player ${currentPlayer + 1} wins!`;
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 0 ? 1 : 0;
  statusEl.textContent = `${message} Player ${currentPlayer + 1}'s turn.`;
}

function resetGame() {
  positions = [1, 1];
  currentPlayer = 0;
  gameOver = false;
  statusEl.textContent = "Player 1's turn";
  renderPlayers();
}

rollBtn.addEventListener("click", rollDice);
resetBtn.addEventListener("click", resetGame);

buildBoard();
