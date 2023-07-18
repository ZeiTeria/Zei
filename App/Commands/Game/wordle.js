const { SlashCommandBuilder } = require('discord.js');
const { Wordle } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('wordle')
		.setDescription('Play Wordle game.'),

	usage: ['/wordle'],

	async execute(interaction) {
		const Game = new Wordle({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: '🎮・Worlde',
				color: `${interaction.client.color.black}`,
			},
			customWord: null,
			timeoutTime: 1 * 60 * 1000,
			winMessage: 'You Won! The word was **{word}**.',
			loseMessage: 'You Lose! The word was **{word}**.',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};