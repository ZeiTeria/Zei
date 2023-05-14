const { SlashCommandBuilder } = require('discord.js');
const { exec } = require('child_process');

module.exports = {
	aliases: ['rs'],

	category: "Private",
	
	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('reset')
		.setDescription('Reset Bot Commands.'),
		
	async execute(interaction) {
		exec('pkill -f deploy-commands.js');

    	const deployProcess = exec('node deploy-commands.js');

    	deployProcess.stdout.on('data', data => {
      		console.log(`Output: ${data}`);
    	});

    	deployProcess.stderr.on('data', data => {
      		console.error(`Error: ${data}`);
    	});

		await interaction.reply({
			content :`${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});
	},
};