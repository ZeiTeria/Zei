const { SlashCommandBuilder } = require('discord.js');
const { exec } = require('child_process');
const { userId } = require('../../config.json');

module.exports = {
	aliases: ['rs'],
	data: new SlashCommandBuilder()
		.setName('reset')
		.setDescription('Reset Bot Commands.'),
	category: "private",
	cooldown: 0,
	async execute(interaction) {
		if (interaction.user.id !== userId) {
			return interaction.reply('Sorry, only a specific user can use this command.');
		}
		else {
			exec('pkill -f deploy-commands.js');
    		const deployProcess = exec('node deploy-commands.js');
    		deployProcess.stdout.on('data', data => {
      			console.log(`Output: ${data}`);
    		});
    		deployProcess.stderr.on('data', data => {
      			console.error(`Error: ${data}`);
    		});
			await interaction.reply({content :'Done!', ephermal : true});
		}
	},
};