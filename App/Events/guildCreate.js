const { Events } = require('discord.js');
require('dotenv').config();
const prefixSchema = require('../Databases/Models/prefix');

module.exports = {
	name: Events.GuildCreate,

	async execute(guild) {
		await prefixSchema.create({ Guild: guild.id });
	},
};