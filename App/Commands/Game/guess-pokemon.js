const { SlashCommandBuilder } = require('discord.js');
const { GuessThePokemon } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('guess-pokemon')
		.setDescription('Play Guess The Pokemon game.'),

	usage: ['/guess-pokemon'],

	async execute(interaction) {
		const Game = new GuessThePokemon({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: '🎮・Who\'s The Pokemon',
				color: `${interaction.client.color.black}`,
			},
			timeoutTime: 1 * 60 * 1000,
			winMessage: 'You guessed it right! It was a {pokemon}.',
			loseMessage: 'Better luck next time! It was a {pokemon}.',
			errMessage: 'Unable to fetch pokemon data! Please try again.',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};