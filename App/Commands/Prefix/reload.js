/* eslint-disable no-unused-vars */
require('dotenv').config();

module.exports = {
	name: 'reload',

	description: '-',

	isDeveloper: true,

	run:
		async (client, message, args) => {
			if (!args || args.length < 1) {
				return message.reply({
					content: `${client.emotes.error} | Must provide a command name to reload.`,
				});
			}
			const commandName = args[0];
			const command = client.prefixCommands.get(commandName);

			if (!command) {
				return message.reply({
					content: `${client.emotes.error} | \`${commandName}\` command does not exist`,
				});
			}

			delete require.cache[require.resolve(`./${commandName}.js`)];
			client.prefixCommands.delete(commandName);

			const props = require(`./${commandName}.js`);
			client.prefixCommands.set(commandName, props);
			message.reply(`${client.emotes.success} | Done! The command \`${commandName}\` has been reloaded`);
		},
};