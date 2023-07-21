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
		console.log(interaction.guild.shardId);
		return interaction.reply({
			content: `Your Server Is Running On Shard ID`,
			ephemeral: true,
		});
	},
};