const { SlashCommandBuilder } = require('discord.js');
require('dotenv').config();
const { deployCommands } = require('../../Utils/deployCommands');
const { logId } = require('../../config.json');
const { version } = require('../../package.json');

module.exports = {
	aliases: [],

	category: "Private",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('restart')
		.setDescription('Restart the bot process.'),

	usage: ['/restart'],
				
	async execute(interaction) {

		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`, 
			ephemeral: true,
		});

		// Kill The Bot
        await interaction.client.destroy();

		console.log('Bot has been disconnected');

		await interaction.client.login(process.env.TOKEN);
		
		console.log(`Reconnecting! Logged in as ${interaction.client.user.tag}`);

		deployCommands();

		interaction.client.channels.cache.get(logId).send(`${interaction.client.user.username} **${version}** is reconnecting`);
	},
};