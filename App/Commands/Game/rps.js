const { SlashCommandBuilder } = require('discord.js');
const { RockPaperScissors } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('rps')
		.setDescription('Play Rock Paper Scissors game.')
		.addUserOption(option =>
			option
				.setName('target')
				.setDescription('Player you want to versus')
				.setRequired(true),
		),

	example: '/rps @ZTeria',

	usage: ['/rps [target]'],

	async execute(interaction) {
		const target = interaction.options.getUser('target');

		const Game = new RockPaperScissors({
			message: interaction,
			isSlashGame: true,
			opponent: target,
			embed: {
				title: '🎮・Rock Paper Scissor',
				color: `${interaction.client.color.black}`,
				description: 'Press a button below to make a choice.',
			},
			buttons: {
				rock: 'Rock',
				paper: 'Paper',
				scissors: 'Scissors',
			},
			emojis: {
				rock: '🌑',
				paper: '📰',
				scissors: '✂️',
			},
			timeoutTime: 1 * 60 * 1000,
			mentionUser: true,
			buttonStyle: 'PRIMARY',
			pickMessage: 'You choose {emoji}.',
			winMessage: '**{player}** won the Game! Congratulations!',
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