const { SlashCommandBuilder } = require('discord.js');
const { deployCommands } = require('../../Handlers/commands');

module.exports = {
	aliases: [],

	category: 'Private',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('reset')
		.setDescription('Reset Bot Commands.'),

	usage: ['/reset'],

	isPrivate: true,

	async execute(interaction) {
		deployCommands();

		await interaction.reply({
			content: `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});
	},
};