const { SlashCommandBuilder } = require('discord.js');
const { Minesweeper } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('minesweeper')
		.setDescription('Play Minesweeper game.'),

	usage: ['/minesweeper'],

	async execute(interaction) {
		const Game = new Minesweeper({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: '🎮・Minesweeper',
				color: `${interaction.client.color.black}`,
				description: 'Click on the buttons to reveal the blocks except mines.',
			},
			timeoutTime: 1 * 60 * 1000,
			emojis: { flag: '🚩', mine: '💣' },
			mines: 5,
			winMessage: 'You won the Game! You successfully avoided all the mines.',
			loseMessage: 'You lost the Game! Beaware of the mines next time.',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};