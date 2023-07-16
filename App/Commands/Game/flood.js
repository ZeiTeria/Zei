const { SlashCommandBuilder } = require('discord.js');
const { Flood } = require('discord-gamecord');
require('colors');

module.exports = {
	aliases: [],

	category: 'Game',

	data: new SlashCommandBuilder()
		.setName('flood')
		.setDescription('Play Flood game.')
		.addStringOption(option =>
			option
				.setName('difficulty')
				.setDescription('Game Difficulty')
				.setAutocomplete(true),
		),

	example: '/flood Normal',

	usage: ['/flood (difficulty)'],

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'difficulty') {
			choices = [
				{ name: 'Easy', value: '8' },
				{ name: 'Normal', value: '13' },
				{ name: 'Hard', value: '18' },
			];
		}

		const filtered = choices.filter(choice => choice.name.toLowerCase().includes(focusedOption.value.toLowerCase()));

		let options;
		if (filtered.length > 25) {
			options = filtered.slice(0, 25);
		}
		else {
			options = filtered;
		}

		const mappedChoices = options.map(choice => ({
			name: choice.name,
			value: choice.value,
		}));

		await interaction.respond(mappedChoices);
	},

	async execute(interaction) {
		const diff = interaction.options.getString('difficulty') || '13';
		const difficulty = parseInt(diff, 10);

		const game = new Flood({
			message: interaction,
			isSlashGame: true,
			embed: {
				title: 'Flood Game',
				color: `${interaction.client.color.black}`,
			},
			timeoutTime: 1 * 60 * 1000,
			difficulty: difficulty,
			winMessage: 'You won! You took **{turns}** turns.',
			loseMessage: 'You lost! You took **{turns}** turns.',
			playerOnlyMessage: 'Only {player} can use these buttons.',
		});

		game.startGame();
		game.on('gameOver', () => {
			return;
		});
	},
};