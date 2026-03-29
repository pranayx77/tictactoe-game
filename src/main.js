import './style.css'

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let isGameActive = true;
let scoreX = 0;
let scoreO = 0;

const WINNING_CONDITIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const cells = document.querySelectorAll('.cell');
const turnIndicator = document.getElementById('turnIndicator');
const scoreXDisplay = document.getElementById('scoreX');
const scoreODisplay = document.getElementById('scoreO');
const resetBtn = document.getElementById('resetBtn');

function handleCellClick(e) {
  const cell = e.target;
  const index = parseInt(cell.getAttribute('data-index'));

  if (board[index] !== '' || !isGameActive) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add('filled', currentPlayer.toLowerCase());

  checkWin();
}

function checkWin() {
  let roundWon = false;
  let winningCells = [];

  for (let i = 0; i < WINNING_CONDITIONS.length; i++) {
    const [a, b, c] = WINNING_CONDITIONS[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      winningCells = [a, b, c];
      break;
    }
  }

  if (roundWon) {
    handleWin(winningCells);
    return;
  }

  const roundDraw = !board.includes('');
  if (roundDraw) {
    handleDraw();
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateTurnIndicator();
}

function handleWin(winningCells) {
  isGameActive = false;
  const winnerClass = currentPlayer === 'X' ? 'cyan' : 'pink';
  turnIndicator.innerHTML = `Player <span class="highlight ${winnerClass}">${currentPlayer}</span> Wins!`;
  
  if (currentPlayer === 'X') {
    scoreX++;
    scoreXDisplay.textContent = scoreX;
  } else {
    scoreO++;
    scoreODisplay.textContent = scoreO;
  }

  winningCells.forEach(index => {
    cells[index].classList.add('win');
  });
}

function handleDraw() {
  isGameActive = false;
  turnIndicator.innerHTML = `It's a <span class="highlight neon-draw" style="color:#b9cacb; text-shadow:0 0 10px #b9cacb;">Draw!</span>`;
}

function updateTurnIndicator() {
  const colorClass = currentPlayer === 'X' ? 'cyan' : 'pink';
  turnIndicator.innerHTML = `Player <span class="highlight ${colorClass}">${currentPlayer}</span>'s Turn`;
}

function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  isGameActive = true;
  updateTurnIndicator();

  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('filled', 'x', 'o', 'win');
  });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);
