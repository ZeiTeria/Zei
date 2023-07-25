/* eslint-disable no-unused-vars */
const fs = require('fs');
const prefixSchema = require('../../Databases/Models/prefix');
const developerUserSchema = require('../../Databases/Models/developerUser');

module.exports = {
	name: 'help',

	description: '-',

	run:
		async (client, message, args) => {
			const data = await prefixSchema.findOne({ Guild: message.guildId });
			const prefix = data.Prefix;

			const userDoc = await developerUserSchema.find();
			const userArray = userDoc.map(user => user.ID);

			const commandList = client.prefixCommands
				.filter(cmd => !cmd.isDeveloper || userArray.includes(`${message.author.id}`))
				.map(cmd => `${prefix}${cmd.name}`)
				.join('\n');
			message.reply({
				content: `**Available Commands:**\n\`${commandList}\``,
			});
		},
};