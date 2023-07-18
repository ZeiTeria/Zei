const { SlashCommandBuilder } = require('discord.js');
const { Connect4 } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('connect4')
		.setDescription('Play Connect 4 game.')
		.addUserOption(option =>
			option
				.setName('target')
				.setDescription('Player you want to versus')
				.setRequired(true),
		),

	example: '/connect4 @ZTeria',

	usage: ['/connect4 [target]'],

	async execute(interaction) {
		const target = interaction.options.getUser('target');

		const Game = new Connect4({
			message: interaction,
			opponent: target,
			isSlashGame: true,
			embed: {
				title: '🎮・Connect 4',
				statusTitle: 'Status',
				color: `${interaction.client.color.black}`,
			},
			emojis: {
				board: '⚪',
				player1: '🔴',
				player2: '🟡',
			},
			mentionUser: true,
			timeoutTime: 1 * 60 * 1000,
			buttonStyle: 'PRIMARY',
			turnMessage: '{emoji} | Its turn of player **{player}**.',
			winMessage: '{emoji} | **{player}** won the Connect 4 Game.',
			tieMessage: 'The Game tied! No one won the Game!',
			playerOnlyMessage: `${interaction.client.emotes.error} | Only {player} and {opponent} can use this buttons.`,
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};