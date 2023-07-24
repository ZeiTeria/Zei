/* eslint-disable no-unused-vars */
require('dotenv').config();

module.exports = {
	name: 'reload',

	description: '-',

	run:
		async (client, message, args) => {
			if (message.author.id !== process.env.USER) {
				return message.reply(`${client.emotes.error} | Only certain user can use this command.`);
			}

			if (!args || args.length < 1) return message.reply(`${client.emotes.error} | Must provide a command name to reload.`);
			const commandName = args[0];

			if (!client.prefixCommands.has(commandName)) {
				return message.reply(`${client.emotes.error} | \`${commandName}\` command does not exist`);
			}

			delete require.cache[require.resolve(`./${commandName}.js`)];
			client.prefixCommands.delete(commandName);

			const props = require(`./${commandName}.js`);
			client.prefixCommands.set(commandName, props);
			message.reply(`${client.emotes.success} | Done! The command \`${commandName}\` has been reloaded`);
		},
};