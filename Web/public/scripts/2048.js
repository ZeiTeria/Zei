/* eslint-disable no-undef */
document.addEventListener('DOMContentLoaded', () => {
	const board = document.getElementById('board');
	const scoreDisplay = document.getElementById('score');
	const gameOverMsg = document.getElementById('game-over');
	const restartBtn = document.getElementById('restart-btn');

	let score = 0;
	const boardState = [];
	let gameEnded = false;

	// Create initial empty board state
	function createBoard() {
		for (let i = 0; i < 4; i++) {
			boardState[i] = [];
			for (let j = 0; j < 4; j++) {
				boardState[i][j] = 0;
			}
		}
	}

	// Add a new tile to the board (2 or 4)
	function addTile() {
		const emptyCells = [];
		for (let i = 0; i < 4; i++) {
			for (let j = 0; j < 4; j++) {
				if (boardState[i][j] === 0) {
					emptyCells.push({ row: i, col: j });
				}
			}
		}
		if (emptyCells.length > 0) {
			const { col, row } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
			boardState[row][col] = Math.random() < 0.9 ? 2 : 4;
		}
	}

	// Update the board UI
	function renderBoard() {
		board.innerHTML = '';
		for (let i = 0; i < 4; i++) {
			for (let j = 0; j < 4; j++) {
				const tileValue = boardState[i][j];
				const tile = document.createElement('div');
				tile.className = `tile tile-${tileValue}`;
				tile.textContent = tileValue !== 0 ? tileValue : '';
				tile.style.top = `${i * 60}px`;
				tile.style.left = `${j * 60}px`;
				board.appendChild(tile);
			}
		}
		scoreDisplay.textContent = `Score: ${score}`;
	}

	// Initialize the game
	function initGame() {
		createBoard();
		addTile();
		addTile();
		renderBoard();
		gameEnded = false;
	}

	// Handle key events for tile movement
	function handleKey(event) {
		if (gameEnded) return;
		const key = event.key;
		let moved = false;
		switch (key) {
			case 'ArrowUp':
				moved = moveUp();
				break;
			case 'ArrowDown':
				moved = moveDown();
				break;
			case 'ArrowLeft':
				moved = moveLeft();
				break;
			case 'ArrowRight':
				moved = moveRight();
				break;
		}
		if (moved) {
			addTile();
			renderBoard();
			checkGameOver();
		}
	}

	// Move tiles up
	function moveUp() {
		let moved = false;
		for (let col = 0; col < 4; col++) {
			for (let row = 1; row < 4; row++) {
				if (boardState[row][col] !== 0) {
					let newRow = row - 1;
					while (newRow >= 0 && boardState[newRow][col] === 0) {
						boardState[newRow][col] = boardState[newRow + 1][col];
						boardState[newRow + 1][col] = 0;
						newRow--;
						moved = true;
					}
					if (newRow >= 0 && boardState[newRow][col] === boardState[newRow + 1][col]) {
						boardState[newRow][col] *= 2;
						score += boardState[newRow][col];
						boardState[newRow + 1][col] = 0;
						moved = true;
					}
				}
			}
		}
		return moved;
	}

	// Move tiles down
	function moveDown() {
		let moved = false;
		for (let col = 0; col < 4; col++) {
			for (let row = 2; row >= 0; row--) {
				if (boardState[row][col] !== 0) {
					let newRow = row + 1;
					while (newRow < 4 && boardState[newRow][col] === 0) {
						boardState[newRow][col] = boardState[newRow - 1][col];
						boardState[newRow - 1][col] = 0;
						newRow++;
						moved = true;
					}
					if (newRow < 4 && boardState[newRow][col] === boardState[newRow - 1][col]) {
						boardState[newRow][col] *= 2;
						score += boardState[newRow][col];
						boardState[newRow - 1][col] = 0;
						moved = true;
					}
				}
			}
		}
		return moved;
	}

	// Move tiles left
	function moveLeft() {
		let moved = false;
		for (let row = 0; row < 4; row++) {
			for (let col = 1; col < 4; col++) {
				if (boardState[row][col] !== 0) {
					let newCol = col - 1;
					while (newCol >= 0 && boardState[row][newCol] === 0) {
						boardState[row][newCol] = boardState[row][newCol + 1];
						boardState[row][newCol + 1] = 0;
						newCol--;
						moved = true;
					}
					if (newCol >= 0 && boardState[row][newCol] === boardState[row][newCol + 1]) {
						boardState[row][newCol] *= 2;
						score += boardState[row][newCol];
						boardState[row][newCol + 1] = 0;
						moved = true;
					}
				}
			}
		}
		return moved;
	}

	// Move tiles right
	function moveRight() {
		let moved = false;
		for (let row = 0; row < 4; row++) {
			for (let col = 2; col >= 0; col--) {
				if (boardState[row][col] !== 0) {
					let newCol = col + 1;
					while (newCol < 4 && boardState[row][newCol] === 0) {
						boardState[row][newCol] = boardState[row][newCol - 1];
						boardState[row][newCol - 1] = 0;
						newCol++;
						moved = true;
					}
					if (newCol < 4 && boardState[row][newCol] === boardState[row][newCol - 1]) {
						boardState[row][newCol] *= 2;
						score += boardState[row][newCol];
						boardState[row][newCol - 1] = 0;
						moved = true;
					}
				}
			}
		}
		return moved;
	}

	// Check if the game is over
	function checkGameOver() {
		let gameLost = true;
		for (let row = 0; row < 4; row++) {
			for (let col = 0; col < 4; col++) {
				if (boardState[row][col] === 0 ||
					(row < 3 && boardState[row][col] === boardState[row + 1][col]) ||
					(col < 3 && boardState[row][col] === boardState[row][col + 1])) {
					gameLost = false;
					break;
				}
			}
		}
		if (gameLost) {
			gameOver();
		}
	}

	// Handle game over
	function gameOver() {
		gameEnded = true;
		gameOverMsg.classList.remove('is-hidden');
	}

	// Restart the game
	function restartGame() {
		score = 0;
		createBoard();
		addTile();
		addTile();
		renderBoard();
		gameEnded = false;
		gameOverMsg.classList.add('is-hidden');
	}

	// Event listeners
	document.addEventListener('keydown', handleKey);
	restartBtn.addEventListener('click', restartGame);

	// Initialize the game
	initGame();
});
