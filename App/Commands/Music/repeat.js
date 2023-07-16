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
				.setAutocomplete(true),
		)
		.setDMPermission(false),

	example: '/repeat queue',

	inVoiceChannel: true,

	usage: ['/repeat [mode]'],

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'mode') {
			choices = [
				'off', 'song', 'queue',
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