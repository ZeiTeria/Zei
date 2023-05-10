const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['s'],
	data: new SlashCommandBuilder()
		.setName('server')
		.setDescription('Display info about this server.'),
	category: 'utility',
	async execute(interaction) {
		return interaction.reply(`Server name: ${interaction.guild.name}\nTotal members: ${interaction.guild.memberCount}`);
	},
};