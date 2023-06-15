const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Private',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('off')
		.setDescription('Kill the bot process.'),

	usage: ['/off'],

	isPrivate: true,

	async execute(interaction) {

		await interaction.reply({
			content: `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});

		await interaction.client.destroy();

		console.log('Bot has been disconnected');

		process.exit();
	},
};