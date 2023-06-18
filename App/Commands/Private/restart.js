const { SlashCommandBuilder } = require('discord.js');
require('dotenv').config();
const { deployCommands } = require('../../Handlers/commands');
const { botLog } = require('../../../config.json');
const { version } = require('../../../package.json');
require('colors');

module.exports = {
	aliases: [],

	category: 'Private',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('restart')
		.setDescription('Restart the bot process.'),

	usage: ['/restart'],

	isPrivate: true,

	async execute(interaction) {

		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});

		// Kill The Bot
		await interaction.client.destroy();

		console.log('[OFF]'.red + ' Bot has been disconnected');

		await interaction.client.login(process.env.TOKEN);

		console.log('[RECONNECTED]'.blue + ` Logged in as ${interaction.client.user.tag}`);

		deployCommands();

		interaction.client.channels.cache.get(botLog).send(`${interaction.client.user.username} **${version}** is reconnected`);
	},
};