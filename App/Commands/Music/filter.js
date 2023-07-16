const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',

	data: new SlashCommandBuilder()
		.setName('filter')
		.setDescription('Apply a filter to the music queue.')
		.addStringOption(option =>
			option
				.setName('filter')
				.setDescription('The name of the filter to apply.')
				.setRequired(true)
				.setAutocomplete(true),
		)
		.setDMPermission(false),

	example: '/filter bassboost',

	inVoiceChannel: true,

	usage: ['/filter [filter name]'],

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'filter') {
			choices = [
				'off', '3d', 'bassboost', 'echo', 'karaoke', 'nightcore', 'vaporwave', 'flanger', 'gate', 'haas', 'reverse', 'surround', 'mcompand',
			];
		}

		const filtered = choices.filter(choice => choice.toLowerCase().includes(focusedOption.value.toLowerCase()));

		let options;
		if (filtered.length > 25) {
			options = filtered.slice(0, 25);
		}
		else {
			options = filtered;
		}

		const mappedChoices = options.map(choice => ({
			name: choice,
			value: choice,
		}));

		await interaction.respond(mappedChoices);
	},

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

		if (!queue) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
				ephemeral: true,
			});
		}

		const filter = interaction.options.getString('filter');

		if (filter === 'off') {
			if (queue.filters.size) {
				queue.filters.clear();
			}
			else {
				return interaction.reply({
					content: `${interaction.client.emotes.error} | Filter is curently set: Off`,
					ephemeral: true,
				});
			}
		}
		else if (Object.keys(interaction.client.distube.filters).includes(filter)) {
			if (queue.filters.has(filter)) {
				queue.filters.remove(filter);
			}
			else {
				queue.filters.add(filter);
			}
		}
		else {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | Not a valid filter`,
				ephemeral: true,
			});
		}

		interaction.reply({
			content: `Current Queue Filter: \`${queue.filters.names.join(', ') || 'Off'}\``,
			ephemeral: false,
		});
	},
};