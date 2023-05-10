const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['pong'],
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Replies with Pong!'),
	category: 'fun',
	async execute(interaction) {
		return interaction.reply({ content: 'Secret Pong!', ephemeral: false });
	},
};