const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['ap'],

	category: 'Music',

	data: new SlashCommandBuilder()
		.setName('autoplay')
		.setDescription('Set autoplay to On/Off.')
		.setDMPermission(false),

	inVoiceChannel: true,

	usage: ['/autoplay', '/ap'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

		if (!queue) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
				ephemeral: true,
			});
		}

		const autoplay = await queue.toggleAutoplay();

		await interaction.reply({
			content: `${interaction.client.emotes.success} | AutoPlay: \`${autoplay ? 'On' : 'Off'}\``,
			ephemeral: false,
		});
	},
};