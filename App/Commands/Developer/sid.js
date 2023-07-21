const { SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	data: new SlashCommandBuilder()
		.setName('sid')
		.setDescription('Get Server Shard ID.'),

	usage: ['/sid'],

	isDeveloper: true,

	isShard: true,

	async execute(interaction) {
		const shardId = interaction.guild.shardId + 1;
		return interaction.reply({
			content: `Your Server Is Running On Shard ID: ${shardId}`,
			ephemeral: true,
		});
	},
};