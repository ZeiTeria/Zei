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
		const Game = new TwoZeroFourEight({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: '🎮・2048',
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
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};