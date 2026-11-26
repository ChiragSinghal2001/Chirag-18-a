document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.justifyContent = "center";
document.body.style.minHeight = "100vh";
document.body.style.margin = "0";
document.body.style.backgroundColor = "#f0f0f0";
document.body.style.fontFamily = "Arial, sans-serif";

const title = document.createElement("h1");
title.textContent = "Chessboard";
title.style.marginBottom = "16px";
document.body.appendChild(title);

const board = document.createElement("div");
board.style.display = "grid";
board.style.gridTemplateColumns = "repeat(8, 60px)";
board.style.gridTemplateRows = "repeat(8, 60px)";
board.style.border = "4px solid #333";
document.body.appendChild(board);

const backRowBlack = ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"];
const backRowWhite = ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"];

for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    const square = document.createElement("div");
    square.style.width = "60px";
    square.style.height = "60px";
    square.style.display = "flex";
    square.style.alignItems = "center";
    square.style.justifyContent = "center";
    square.style.fontSize = "36px";
    square.style.backgroundColor = (row + col) % 2 === 0 ? "#f0d9b5" : "#b58863";

    if (row === 0) square.textContent = backRowBlack[col];
    if (row === 1) square.textContent = "♟";
    if (row === 6) square.textContent = "♙";
    if (row === 7) square.textContent = backRowWhite[col];

    board.appendChild(square);
  }
}
