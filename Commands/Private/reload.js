const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['rl'],
	category: "Private",
	cooldown: 0,
	data: new SlashCommandBuilder()
		.setName('reload')
		.setDescription('Reloads a command.')
		.addStringOption(option =>
			option.setName('command_name')
				.setDescription('The command to reload.')
				.setRequired(true)),
	async execute(interaction) {
		const commandName = interaction.options.getString('command_name', true).toLowerCase();
		const command = interaction.client.commands.get(commandName);

		if (!command) {
			return interaction.reply({ content: `There is no command with name \`${commandName}\`!`, ephemeral: true });
		}

		delete require.cache[require.resolve(`../${command.category.charAt(0).toUpperCase() + command.category.slice(1)}/${command.data.name}.js`)];

		try {
	       	interaction.client.commands.delete(command.data.name);
	        const newCommand = require(`../${command.category.charAt(0).toUpperCase() + command.category.slice(1)}/${command.data.name}.js`);
	    	interaction.client.commands.set(newCommand.data.name, newCommand);
	    	await interaction.reply({content: `Done! Command \`${newCommand.data.name}\` was reloaded!`, ephemeral: true});
		} catch (error) {
	        console.error(error);
	        await interaction.reply({content: `There was an error while reloading a command \`${command.data.name}\`:\n\`${error.message}\``, ephemeral: true});
		}
	},
};