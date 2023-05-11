const { SlashCommandBuilder } = require('discord.js');
const { exec } = require('child_process');

module.exports = {
	aliases: ['rs'],
	data: new SlashCommandBuilder()
		.setName('reset')
		.setDescription('Reset Bot Commands.'),
	category: "Private",
	cooldown: 0,
	async execute(interaction) {
		exec('pkill -f deploy-commands.js');
    	const deployProcess = exec('node deploy-commands.js');
    	deployProcess.stdout.on('data', data => {
      		console.log(`Output: ${data}`);
    	});
    	deployProcess.stderr.on('data', data => {
      		console.error(`Error: ${data}`);
    	});
		await interaction.reply({content :'Done!', ephermal : true});
	},
};