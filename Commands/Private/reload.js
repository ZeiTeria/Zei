const { SlashCommandBuilder } = require('discord.js');
const { userId } = require('../../config.json');

module.exports = {
	aliases: ['rl'],
	data: new SlashCommandBuilder()
		.setName('reload')
		.setDescription('Reloads a command.')
		.addStringOption(option =>
			option.setName('command')
				.setDescription('The command to reload.')
				.setRequired(true)),
	category: "Private",
	cooldown: 0,
	async execute(interaction) {
		if (interaction.user.id !== userId) {
			return interaction.reply('Sorry, only a specific user can use this command.');
		}
		else {
			const commandName = interaction.options.getString('command', true).toLowerCase();
			const command = interaction.client.commands.get(commandName);

			if (!command) {
				return interaction.reply(`There is no command with name \`${commandName}\`!`);
			}

			delete require.cache[require.resolve(`../${command.category.charAt(0).toUpperCase() + command.category.slice(1)}/${command.data.name}.js`)];

			try {
	       		interaction.client.commands.delete(command.data.name);
	        	const newCommand = require(`../${command.category.charAt(0).toUpperCase() + command.category.slice(1)}/${command.data.name}.js`);
	    	    interaction.client.commands.set(newCommand.data.name, newCommand);
	    	    await interaction.reply({content: `Done! Command \`${newCommand.data.name}\` was reloaded!`, ephermal : true});
			} catch (error) {
	        	console.error(error);
	        	await interaction.reply({content: `There was an error while reloading a command \`${command.data.name}\`:\n\`${error.message}\``, ephermal : true});
			}
		}
	},
};