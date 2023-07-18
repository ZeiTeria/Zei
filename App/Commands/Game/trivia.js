const { SlashCommandBuilder } = require('discord.js');
const { Trivia } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('trivia')
		.setDescription('Play Trivia game.')
		.addStringOption(option =>
			option
				.setName('difficulty')
				.setDescription('Game Difficulty')
				.addChoices(
					{ name: 'Easy', value: 'Easy' },
					{ name: 'Medium', value: 'Medium' },
					{ name: 'Hard', value: 'Hard' },
				),
		)
		.addStringOption(option =>
			option
				.setName('mode')
				.setDescription('Game Mode')
				.addChoices(
					{ name: 'Single', value: 'Single' },
					{ name: 'Multiple', value: 'Multiple' },
				),
		),

	example: '/trivia Hard Single',

	usage: ['/trivia (difficulty) (mode)'],

	async execute(interaction) {
		const diff = interaction.options.getString('difficulty') || 'Medium';
		const mode = interaction.options.getString('mode') || 'Multiple';

		const Game = new Trivia({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: `🎮・Trivia (${diff} ${mode})`,
				description: 'You have 60 seconds to guess the answer.',
				color: `${interaction.client.color.black}`,
			},
			timeoutTime: 1 * 60 * 1000,
			buttonStyle: 'PRIMARY',
			trueButtonStyle: 'SUCCESS',
			falseButtonStyle: 'DANGER',
			mode: `${mode.toLowerCase()}`,
			difficulty: `${diff.toLowerCase()}`,
			winMessage: 'You won! The correct answer is {answer}.',
			loseMessage: 'You lost! The correct answer is {answer}.',
			errMessage: 'Unable to fetch question data! Please try again.',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};