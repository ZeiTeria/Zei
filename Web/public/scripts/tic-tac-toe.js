/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
const player1 = 'X';
const player2 = 'O';
let currentPlayer = player1;
let moves = 0;
let gameEnded = false;

// 2D array representing the game grid
const grid = [
	['', '', ''],
	['', '', ''],
	['', '', ''],
];

// Function to make a move in the game
function makeMove(row, col) {
	if (!gameEnded && grid[row][col] === '') {
		grid[row][col] = currentPlayer;
		event.target.innerHTML = currentPlayer;
		event.target.style.cursor = 'default';
		moves++;
		checkWinCondition();
		switchPlayer();
	}
}

function makeBotMove() {
	if (gameEnded) {
		return;
	}

	let col, row;
	do {
		row = Math.floor(Math.random() * 3);
		col = Math.floor(Math.random() * 3);
	} while (grid[row][col] !== '');

	// Set the bot's symbol on the grid
	grid[row][col] = currentPlayer;
	document.getElementById(`cell-${row}-${col}`).innerHTML = currentPlayer;

	// Check if the bot wins or if it's a draw
	checkGameResult();

	// Switch the current player
	currentPlayer = currentPlayer === player1 ? player2 : player1;
}

// Function to switch the current player
function switchPlayer() {
	currentPlayer = currentPlayer === player1 ? player2 : player1;
}

// Function to check for a winning condition
function checkWinCondition() {
	const winningCombinations = [
		[[0, 0], [0, 1], [0, 2]],
		[[1, 0], [1, 1], [1, 2]],
		[[2, 0], [2, 1], [2, 2]],
		[[0, 0], [1, 0], [2, 0]],
		[[0, 1], [1, 1], [2, 1]],
		[[0, 2], [1, 2], [2, 2]],
		[[0, 0], [1, 1], [2, 2]],
		[[0, 2], [1, 1], [2, 0]],
	];

	for (let i = 0; i < winningCombinations.length; i++) {
		const combination = winningCombinations[i];
		const [a, b, c] = combination;

		if (
			grid[a[0]][a[1]] === currentPlayer &&
			grid[b[0]][b[1]] === currentPlayer &&
			grid[c[0]][c[1]] === currentPlayer
		) {
			gameEnded = true;
			document.getElementById('message').innerHTML = `Player ${currentPlayer} wins!`;
			return;
		}
	}

	if (moves === 9) {
		gameEnded = true;
		document.getElementById('message').innerHTML = 'It\'s a draw!';
	}
}

// Function to reset the game
function resetGame() {
	for (let i = 0; i < grid.length; i++) {
		for (let j = 0; j < grid[i].length; j++) {
			grid[i][j] = '';
		}
	}

	const cells = document.getElementsByTagName('td');
	for (let i = 0; i < cells.length; i++) {
		cells[i].innerHTML = '';
		cells[i].style.cursor = 'pointer';
	}

	currentPlayer = player1;
	moves = 0;
	gameEnded = false;
	document.getElementById('message').innerHTML = '';
}
