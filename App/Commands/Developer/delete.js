const { SlashCommandBuilder } = require('discord.js');
const { deleteCommands } = require('../../Handlers/commands');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('delete')
		.setDescription('Delete Bot Commands.')
		.addStringOption(option =>
			option
				.setName('id')
				.setDescription('The command to delete')
				.setRequired(true),
		),

	example: '/delete 1107639097738137611',

	usage: ['/delete [command id]'],

	isDeveloper: true,

	async execute(interaction) {
		const command = interaction.options.getString('id');

		deleteCommands(command);

		await interaction.reply({
			content: `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});
	},
};