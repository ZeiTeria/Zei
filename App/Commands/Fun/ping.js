const { SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: ['ms', 'latency'],

	category: 'Fun',

	data: new SlashCommandBuilder()
		.setName('ping')
		.setDescription('Get the current bot ping.'),

	usage: ['/latency', '/ms', '/ping'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const latency = Math.round(interaction.client.ws.ping);

			await interaction.editReply({
				content: `My Latency is ${latency}ms!`,
				ephemeral: false,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
			await interaction.deleteReply();
			await interaction.followUp({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};