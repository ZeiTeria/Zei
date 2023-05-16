const { SlashCommandBuilder } = require('discord.js');
const { deleteCommands } = require('../../Utils/deleteCommands')

module.exports = {
	aliases: ['dl'],

	category: "Private",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('delete')
		.setDescription('Delete Bot Commands.')
		.addStringOption(option =>
			option
				.setName('command_id')
				.setDescription('The command to delete')
				.setRequired(true)
		),
				
	async execute(interaction) {
		const command = interaction.options.getString('command_id');

		deleteCommands(command);
		
		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`, 
			ephemeral: true,
		});
	},
};