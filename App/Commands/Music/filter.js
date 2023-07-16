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
				.addChoices(
					{ name: 'off', value: 'off' },
					{ name: '3d', value: '3d' },
					{ name: 'bassboost', value: 'bassboost' },
					{ name: 'echo', value: 'echo' },
					{ name: 'karaoke', value: 'karaoke' },
					{ name: 'nightcore', value: 'nightcore' },
					{ name: 'vaporwave', value: 'vaporwave' },
					{ name: 'flanger', value: 'flanger' },
					{ name: 'gate', value: 'gate' },
					{ name: 'haas', value: 'haas' },
					{ name: 'reverse', value: 'reverse' },
					{ name: 'surround', value: 'surround' },
					{ name: 'mcompand', value: 'mcompand' },
				),
		)
		.setDMPermission(false),

	example: '/filter bassboost',

	inVoiceChannel: true,

	usage: ['/filter [filter name]'],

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