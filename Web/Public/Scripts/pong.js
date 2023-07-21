/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
const canvas = document.getElementById('pong');
const context = canvas.getContext('2d');

// Paddle dimensions
const paddleWidth = 10;
const paddleHeight = 100;
const paddleGap = 10;

// Paddle position and movement
const player = {
	x: paddleGap,
	y: canvas.height / 2 - paddleHeight / 2,
	width: paddleWidth,
	height: paddleHeight,
	dy: 10,
	score: 0,
};

const bot = {
	x: canvas.width - paddleGap - paddleWidth,
	y: canvas.height / 2 - paddleHeight / 2,
	width: paddleWidth,
	height: paddleHeight,
	dy: 4,
	score: 0,
};

// Ball dimensions and movement
const ball = {
	x: canvas.width / 2,
	y: canvas.height / 2,
	radius: 10,
	speed: 4,
	dx: 4,
	dy: 4,
};

// Difficulty levels
const difficultyLevels = {
	easy: { name: 'Easy', botSpeed: 2 },
	normal: { name: 'Normal', botSpeed: 4 },
	hard: { name: 'Hard', botSpeed: 6 },
};

let currentDifficulty = difficultyLevels.normal;
let gameStarted = false;

// Move the player's paddle
function movePlayer(event) {
	const key = event.key.toLowerCase();
	if (key === 'w' && player.y > 0) {
		player.y -= player.dy;
	}
	else if (key === 's' && player.y + player.height < canvas.height) {
		player.y += player.dy;
	}
}

// Start the game
function startGame() {
	const difficultySelect = document.getElementById('difficulty');
	const selectedDifficulty = difficultySelect.value;
	currentDifficulty = difficultyLevels[selectedDifficulty];
	gameStarted = true;
}

// Game loop
function gameLoop() {
	if (gameStarted) {
		// Clear the canvas
		context.clearRect(0, 0, canvas.width, canvas.height);

		// Draw the paddles
		drawPaddle(player.x, player.y, player.width, player.height);
		drawPaddle(bot.x, bot.y, bot.width, bot.height);

		// Move the ball
		ball.x += ball.dx;
		ball.y += ball.dy;

		// Draw the ball
		drawBall(ball.x, ball.y, ball.radius);

		// Move the player's paddle
		document.addEventListener('keydown', movePlayer);

		// Update the game
		updateGame();

		// Request animation frame
		requestAnimationFrame(gameLoop);
	}
}

// Update the game state
function updateGame() {
	// Check collision with paddles
	if (
		ball.y + ball.radius >= player.y &&
		ball.y - ball.radius <= player.y + player.height &&
		ball.dx < 0
	) {
		// Reverse ball direction on collision
		ball.dx = -ball.dx;

		// Adjust ball speed based on the current difficulty
		ball.dx *= currentDifficulty.botSpeed;
		ball.dy *= currentDifficulty.botSpeed;

		// Increase player's score
		player.score++;
	}
	else if (
		ball.y + ball.radius >= bot.y &&
		ball.y - ball.radius <= bot.y + bot.height &&
		ball.dx > 0
	) {
		// Reverse ball direction on collision
		ball.dx = -ball.dx;

		// Adjust ball speed based on the current difficulty
		ball.dx *= currentDifficulty.botSpeed;
		ball.dy *= currentDifficulty.botSpeed;

		// Increase bot's score
		bot.score++;
	}

	// Check collision with walls
	if (ball.y + ball.radius >= canvas.height || ball.y - ball.radius <= 0) {
		ball.dy = -ball.dy;
	}

	// Update the scores
	updateScores();
}

// Draw a paddle
function drawPaddle(x, y, width, height) {
	context.fillStyle = '#000';
	context.fillRect(x, y, width, height);
}

// Draw the ball
function drawBall(x, y, radius) {
	context.fillStyle = '#000';
	context.beginPath();
	context.arc(x, y, radius, 0, Math.PI * 2, false);
	context.closePath();
	context.fill();
}

// Update the scores
function updateScores() {
	context.font = '20px Arial';
	context.fillText(`Player: ${player.score}`, canvas.width / 4, 30);
	context.fillText(`Bot: ${bot.score}`, (canvas.width / 4) * 3, 30);
}

// Start the game loop
gameLoop();
