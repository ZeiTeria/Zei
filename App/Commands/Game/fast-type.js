const { SlashCommandBuilder } = require('discord.js');
const { FastType } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('fast-type')
		.setDescription('Play Fast Type game.'),

	usage: ['/fast-type'],

	async execute(interaction) {
		const sentences = [
			'I Love You more than a shit.',
			'Type Faster faster and F4ster.',
			'Join Zei Family!',
		];

		const sentence = sentences[Math.floor(Math.random() * sentences.length)];

		const game = new FastType({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: 'Fast Type Game',
				color: `${interaction.client.color.black}`,
				description: 'You have {time} seconds to type the sentence below.',
			},
			timeoutTime: 1 * 60 * 1000,
			sentence: `${sentence}`,
			winMessage: 'You won! You finished the type race in {time} seconds with wpm of {wpm}.',
			loseMessage: 'You lost! You didn`t type the correct sentence in time.',
		});

		game.startGame();
		game.on('gameOver', () => {
			return;
		});
	},
};