const { SlashCommandBuilder } = require('discord.js');
const { FindEmoji } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('find-emoji')
		.setDescription('Play Find Emoji game.'),

	usage: ['/find-emoji'],

	async execute(interaction) {
		const Game = new FindEmoji({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: 'Find Emoji Game',
				color: `${interaction.client.color.black}`,
				description: 'Remember the emojis from the board below.',
				findDescription: 'Find the {emoji} emoji before the time runs out.',
			},
			timeoutTime: 1 * 60 * 1000,
			hideEmojiTime: 5 * 1000,
			buttonStyle: 'PRIMARY',
			emojis: ['🍉', '🍇', '🍊', '🍋', '🥭', '🍎', '🍏', '🥝'],
			winMessage: 'You won! You selected the correct emoji. {emoji}',
			loseMessage: 'You lost! You selected the wrong emoji. {emoji}',
			timeoutMessage: 'You lost! You ran out of time. The emoji is {emoji}',
			playerOnlyMessage: 'Only {player} can use these buttons.',
		});

		Game.startGame();
		Game.on('gameOver', () => {
			return;
		});
	},
};