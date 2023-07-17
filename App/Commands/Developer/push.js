const { SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('push')
		.setDescription('Upload file to github.'),

	usage: ['/push'],

	isDeveloper: true,

	async execute(interaction) {

		require('../../../push');

		await interaction.reply({
			content: `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});
	},
};