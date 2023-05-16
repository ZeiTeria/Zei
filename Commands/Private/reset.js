const { SlashCommandBuilder } = require('discord.js');
const { deployCommands } = require('../../Utils/deployCommands');

module.exports = {
	aliases: ['rs'],

	category: "Private",
	
	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('reset')
		.setDescription('Reset Bot Commands.'),
		
	async execute(interaction) {
		deployCommands();
		
		await interaction.reply({
			content :`${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});
	},
};