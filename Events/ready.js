const { Events } = require('discord.js');
const { logId } = require('../config.json');
const { version } = require('../package.json');

module.exports = {
	name: Events.ClientReady,
	once: true,
	execute(client) {
		console.log(`Ready! Logged in as ${client.user.tag}`);
		require('../deploy-commands');
		client.channels.cache.get(logId).send(`${client.user.username} **${version}** is online`);
	},
};