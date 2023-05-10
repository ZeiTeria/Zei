const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['ms', 'latency'],
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Replies with Pong!'),
	category: 'fun',
	async execute(interaction) {
		await interaction.reply({ content: 'Pinging...', ephemeral: false });
		const latency = Math.round(interaction.client.ws.ping);
		return interaction.editReply(`Your Latency is ${latency}ms`);
	},
};