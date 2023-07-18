const { SlashCommandBuilder } = require('discord.js');
const { Snake } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('snake')
		.setDescription('Play Snake game.'),

	usage: ['/snake'],

	async execute(interaction) {
		const Game = new Snake({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: '🎮・Snake',
				overTitle: 'Game Over',
				color: `${interaction.client.color.black}`,
			},
			emojis: {
				board: '⬛',
				food: '🍎',
				up: '⬆️',
				down: '⬇️',
				left: '⬅️',
				right: '➡️',
			},
			snake: { head: '🟢', body: '🟩', tail: '🟢', skull: '💀' },
			foods: ['🍎', '🍇', '🍊', '🍅', '🥕', '🥝', '🌽'],
			stopButton: 'Stop',
			timeoutTime: 1 * 60 * 1000,
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};