const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['off'],

	category: "Private",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('offline')
		.setDescription('Kill the bot process.'),

	usage: ['/offline', '/off'],
				
	async execute(interaction) {

		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`, 
			ephemeral: true,
		});

		// Kill The Bot
        await interaction.client.destroy();

        console.log('Bot has been disconnected');

        // Exit the Node.js process
        //process.exit();
	},
};