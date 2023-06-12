const { Events } = require('discord.js');

const { botLog } = require('../../config.json');
const { version } = require('../../package.json');
const { changeConfig, deployCommands } = require('../utils');

module.exports = {
	name: Events.ClientReady,

	once: true,

	execute(client) {
		// Console Ready
		console.log(`Ready! Logged in as ${client.user.tag}`);

		// Run Deploy-Commands.js
		deployCommands();

		// Change The ChannelId To 0
		// changeConfig('channelId', '1108324004604944395');

		// Send Ready To BotLog
		client.channels.cache.get(botLog).send(`${client.user.username} **${version}** is online`);
	},
};