const { Events } = require('discord.js');
require('dotenv').config();
const prefixSchema = require('../Databases/Models/prefix');

module.exports = {
	name: Events.GuildDelete,

	async execute(guild) {
		await prefixSchema.findOneAndDelete({ Guild: guild.id });
	},
};