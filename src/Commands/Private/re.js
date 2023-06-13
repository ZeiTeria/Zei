const { SlashCommandBuilder } = require('discord.js');

const { runEvent } = require('../../utils');

module.exports = {
	aliases: [],

	category: 'Private',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('re')
		.setDescription('Runs a client event.')
		.addStringOption(option =>
			option
				.setName('name')
				.setDescription('Event name')
				.setRequired(true),
		),

	example: '/re messageDelete',

	usage: ['/re [name]'],

	isPrivate: true,

	async execute(interaction) {
		const eventName = interaction.options.getString('name');

		const state = await runEvent(eventName);

		if (state) {
			await interaction.reply({
				content: `${interaction.client.emotes.success} | Done!`,
				ephemeral: true,
			});
		}
		else {
			await interaction.reply({
				content: `${interaction.client.emotes.error} | Invalid event name.`,
				ephemeral: true,
			});
		}
	},
};