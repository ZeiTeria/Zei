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
					{ name: 'Easy', value: 'Easy' },
					{ name: 'Normal', value: 'Normal' },
					{ name: 'Hard', value: 'Hard' },
				),
		),

	example: '/flood Normal',

	usage: ['/flood (difficulty)'],

	async execute(interaction) {
		const diff = interaction.options.getString('difficulty') || 'Normal';
		let difficulty;
		if (diff === 'Easy') difficulty = 8;
		else if (diff === 'Normal') difficulty = 13;
		else if (diff === 'Hard') difficulty = 18;


		const Game = new Flood({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: `🎮・Flood (${diff})`,
				color: `${interaction.client.color.black}`,
			},
			timeoutTime: 1 * 60 * 1000,
			difficulty: difficulty,
			winMessage: 'You won! You took **{turns}** turns.',
			loseMessage: 'You lost! You took **{turns}** turns.',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};