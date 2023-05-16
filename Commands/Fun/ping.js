const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['ms', 'latency'],

	category: 'Fun',
	
	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Your ping.'),

	example: '',

	usage: '/ping',

	async execute(interaction) {
		await interaction.reply({
			content: 'Pinging...',
			ephemeral: false
		});
		const latency = Math.round(interaction.client.ws.ping);
		return interaction.editReply({
			content: `Your Latency is ${latency}ms`,
		});
	},
};