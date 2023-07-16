const { SlashCommandBuilder } = require('discord.js');
const { TwoZeroFourEight } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('2048')
		.setDescription('Play 2048 game.'),

	usage: ['/2048'],

	async execute(interaction) {
		const game = new TwoZeroFourEight({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: '2048 Game',
				color: `${interaction.client.color.black}`,
			},
			emojis: {
				up: '⬆️',
				down: '⬇️',
				left: '⬅️',
				right: '➡️',
			},
			timeoutTime: 1 * 60 * 1000,
			buttonStyle: 'PRIMARY',
			playerOnlyMessage: 'Only {player} can use this buttons.',
		});

		game.startGame();
		game.on('gameOver', () => {
			return;
		});
	},
};