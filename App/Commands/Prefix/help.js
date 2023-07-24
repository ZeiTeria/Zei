/* eslint-disable no-unused-vars */
const fs = require('fs');
const prefixSchema = require('../../Databases/Models/prefix');

module.exports = {
	name: 'help',

	description: '-',

	run:
		async (client, message, args) => {
			const data = await prefixSchema.findOne({ Guild: message.guildId });
			const prefix = data.Prefix;
			const commandList = client.prefixCommands.map(cmd => `${prefix}${cmd.name}`).join('\n');
			message.channel.send(`**Available Commands:**\n\`${commandList}\``);
		},
};