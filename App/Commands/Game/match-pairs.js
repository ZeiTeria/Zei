const { SlashCommandBuilder } = require('discord.js');
const { MatchPairs } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('match-pairs')
		.setDescription('Play Match Pairs game.'),

	usage: ['/match-pairs'],

	async execute(interaction) {
		const Game = new MatchPairs({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: '🎮・Match Pairs',
				color: `${interaction.client.color.black}`,
				description: '**Click on the buttons to match emojis with their pairs.**',
			},
			timeoutTime: 1 * 60 * 1000,
			emojis: ['🍉', '🍇', '🍊', '🥭', '🍎', '🍏', '🥝', '🥥', '🍓', '🍅', '🍍', '🥕', '🥔'],
			winMessage: '**You won the Game! You turned a total of `{tilesTurned}` tiles.**',
			loseMessage: '**You lost the Game! You turned a total of `{tilesTurned}` tiles.**',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};