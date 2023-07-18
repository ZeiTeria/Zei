const { SlashCommandBuilder } = require('discord.js');
const { Hangman } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('hangman')
		.setDescription('Play Hangman game.'),

	usage: ['/hangman'],

	async execute(interaction) {
		const themes = [
			'nature',
			'sport',
			'color',
			'camp',
			'fruit',
			'discord',
			'winter',
			'pokemon',
		];

		const theme = themes[Math.floor(Math.random() * themes.length)];

		const Game = new Hangman({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: `🎮・Hangman (Theme: ${theme})`,
				color: `${interaction.client.color.black}`,
			},
			timeoutTime: 1 * 60 * 1000,
			hangman: { hat: '🎩', head: '😟', shirt: '👕', pants: '🩳', boots: '👞👞' },
			customWord: null,
			theme: theme,
			winMessage: 'You won! The word was **{word}**.',
			loseMessage: 'You lost! The word was **{word}**.',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};