const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',

	data: new SlashCommandBuilder()
		.setName('repeat')
		.setDescription('Set repeat mode to Song, Queue, or Off.')
		.addStringOption(option =>
			option
				.setName('mode')
				.setDescription('Repeat Mode')
				.setRequired(true)
				.addChoices(
					{ name: 'off', value: 'off' },
					{ name: 'song', value: 'song' },
					{ name: 'queue', value: 'queue' },
				),

		)
		.setDMPermission(false),

	example: '/repeat queue',

	inVoiceChannel: true,

	usage: ['/repeat [mode]'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

		if (!queue) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
				ephemeral: true,
			});
		}

		let mode;
		const option = interaction.options.getString('mode');

		if (option === 'off') {
			mode = 0;
		}
		else if (option === 'song') {
			mode = 1;
		}
		else if (option === 'queue') {
			mode = 2;
		}

		mode = queue.setRepeatMode(mode);

		mode = mode ? (mode === 2 ? 'Repeat queue' : 'Repeat song') : 'Off';

		await interaction.reply({
			content: `${interaction.client.emotes.repeat} | Set repeat mode to \`${mode}\``,
			ephemeral: false,
		});
	},
};