/* eslint-disable no-unused-vars */
require('dotenv').config();

module.exports = {
	name: 'reloads',

	description: '-',

	run:
		async (client, message, args) => {
			if (message.author.id !== process.env.USER) {
				return message.reply(`${client.emotes.error} | Only certain user can use this command.`);
			}

			if (!args || args.length < 1) return message.reply(`${client.emotes.error} | Must provide a command name to reload.`);
			const commandName = args[0];
			const command = client.commands.get(commandName);

			if (!command) {
				return message.reply(`${client.emotes.error} | \`${commandName}\` command does not exist`);
			}

			delete require.cache[require.resolve(`../${command.category.charAt(0).toUpperCase() + command.category.slice(1)}/${command.data.name}.js`)];

			try {
				client.commands.delete(command.data.name);
				const newCommand = require(`../${command.category.charAt(0).toUpperCase() + command.category.slice(1)}/${command.data.name}.js`);
				client.commands.set(newCommand.data.name, newCommand);
				message.reply(`${client.emotes.success} | Done! Command \`${newCommand.data.name}\` was reloaded!`);
			}
			catch (error) {
				console.error('[ERROR]'.red + ` In ${__filename}`, error);
				message.reply(`${client.emotes.error} | There was an error while reloading a command \`${command.data.name}\`:\n\`${error.message}\``);
			}
		},
};