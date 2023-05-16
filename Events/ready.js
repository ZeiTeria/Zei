const { Events } = require('discord.js');

const { logId } = require('../config.json');
const { version } = require('../package.json');
const { deployCommands } = require('../Utils/deployCommands');


module.exports = {
	name: Events.ClientReady,
	
	once: true,

	execute(client) {
		//Console Ready
		console.log(`Ready! Logged in as ${client.user.tag}`);
		
		//Run Deploy-Commands.js
		deployCommands();

		//Send Ready To BotLog
		client.channels.cache.get(logId).send(`${client.user.username} **${version}** is online`);
	},
};