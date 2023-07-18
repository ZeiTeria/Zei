const { SlashCommandBuilder } = require('discord.js');
const { TicTacToe } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: ['ttt'],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('tictactoe')
		.setDescription('Play Tic Tac Toe game.')
		.addUserOption(option =>
			option
				.setName('target')
				.setDescription('Player you want to versus')
				.setRequired(true),
		),

	example: '/tictactoe @ZTeria',

	usage: ['/tictactoe [target]', '/ttt [target]'],

	async execute(interaction) {
		const target = interaction.options.getUser('target');

		const Game = new TicTacToe({
			message: interaction,
			isSlashGame: true,
			opponent: target,
			embed: {
				title: '🎮・Tic Tac Toe',
				statusTitle: 'Status',
				overTitle: 'Game Over',
				color: `${interaction.client.color.black}`,
			},
			emojis: {
				xButton: '❌',
				oButton: '🔵',
				blankButton: '➖',
			},
			timeoutTime: 1 * 60 * 1000,
			mentionUser: true,
			xButtonStyle: 'DANGER',
			oButtonStyle: 'PRIMARY',
			turnMessage: '{emoji} | Its turn of player **{player}**.',
			winMessage: '{emoji} | **{player}** won the TicTacToe Game.',
			tieMessage: 'The Game tied! No one won the Game!',
			timeoutMessage: 'The Game went unfinished! No one won the Game!',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} and {opponent} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};