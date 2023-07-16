const { SlashCommandBuilder } = require('discord.js');
const { Flood } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('flood')
		.setDescription('Play Flood game.')
		.addStringOption(option =>
			option
				.setName('difficulty')
				.setDescription('Game Difficulty')
				.addChoices(
					{ name: 'Easy', value: '8' },
					{ name: 'Normal', value: '13' },
					{ name: 'Hard', value: '18' },
				),
		),

	example: '/flood Normal',

	usage: ['/flood (difficulty)'],

	async execute(interaction) {
		const diff = interaction.options.getString('difficulty') || '13';
		const difficulty = parseInt(diff, 10);

		const Game = new Flood({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: 'Flood Game',
				color: `${interaction.client.color.black}`,
			},
			timeoutTime: 1 * 60 * 1000,
			difficulty: difficulty,
			winMessage: 'You won! You took **{turns}** turns.',
			loseMessage: 'You lost! You took **{turns}** turns.',
			playerOnlyMessage: 'Only {player} can use these buttons.',
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};