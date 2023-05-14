const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const { exec } = require('child_process');

module.exports = {
	aliases: ['dl'],

	category: "Private",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('delete')
		.setDescription('Delete Bot Commands.')
		.addStringOption(option =>
			option
				.setName('command_id')
				.setDescription('The command to delete')
				.setRequired(true)
		),
				
	async execute(interaction) {
		const command = interaction.options.getString('command_id');

		const configFile = fs.readFileSync('./config.json');
		const config = JSON.parse(configFile);
		config.commandId = command;

		fs.writeFileSync('./config.json', JSON.stringify(config, null, 2));

		exec('pkill -f delete-commands.js');

    	const deployProcess = exec('node delete-commands.js');

    	deployProcess.stdout.on('data', data => {
      		console.log(`Output: ${data}`);
    	});

    	deployProcess.stderr.on('data', data => {
      		console.error(`Error: ${data}`);
    	});
		
		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`, 
			ephemeral: true,
		});
	},
};