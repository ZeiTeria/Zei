const { SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('off')
		.setDescription('Kill the bot process.'),

	usage: ['/off'],

	isDeveloper: true,

	async execute(interaction) {

		await interaction.reply({
			content: `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});

		await interaction.client.destroy();

		console.log('[OFF]'.red + ' Bot has been disconnected');

		process.exit();
	},
};