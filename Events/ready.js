const { Events } = require('discord.js');
const fs = require('fs');

const { logId } = require('../config.json');
const { version } = require('../package.json');


module.exports = {
	name: Events.ClientReady,
	
	once: true,

	execute(client) {
		//Console Ready
		console.log(`Ready! Logged in as ${client.user.tag}`);
		
		//Run Deploy-Commands.js
		require('../deploy-commands');

		//Set CommandId In Config.json = null
		const configFile = fs.readFileSync('./config.json');
		const config = JSON.parse(configFile);
		config.commandId = '';
		fs.writeFileSync('./config.json', JSON.stringify(config, null, 2));

		//Send Ready To BotLog
		client.channels.cache.get(logId).send(`${client.user.username} **${version}** is online`);
	},
};