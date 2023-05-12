const { SlashCommandBuilder } = require('discord.js');
const { exec } = require('child_process');
const fs = require('fs');
const { clientId } = require('../../config.json');
let config = require('../../config.json');

module.exports = {
	aliases: ['dl'],
	category: "Private",
	cooldown: 0,
	data: new SlashCommandBuilder()
		.setName('delete')
		.setDescription('Delete Bot Commands.')
		.addStringOption(option =>
			option.setName('command')
				.setDescription('The command to delete.')
				.setRequired(true)),
	async execute(interaction) {
		const commandName = interaction.options.getString('command', true).toLowerCase();
		const command = interaction.client.commands.get(commandName);

		if (!command) {
			return interaction.reply(`There is no command with name \`${commandName}\`!`);
		}

		const commands = await interaction.client.api.applications(clientId)?.commands?.get();
		const commandsName = commands.find((cmd) => cmd.name === commandName);
		const commandId = commandsName ? commandsName.id : null;
		config.commandId = commandId;

		if(!commandId){
			return interaction.reply(`Fail!`);
		}

		fs.writeFile('../../config.json', JSON.stringify(config), err => {
			if (err) {
			  console.error(err);
			  return;
			}
			console.log('Config file updated successfully!');
		  });

		exec('pkill -f delete-commands.js');

    	const deployProcess = exec('node delete-commands.js');

    	deployProcess.stdout.on('data', data => {
      		console.log(`Output: ${data}`);
    	});

    	deployProcess.stderr.on('data', data => {
      		console.error(`Error: ${data}`);
    	});
		
		await interaction.reply({content :'Done!', ephermal : true});
	},
};