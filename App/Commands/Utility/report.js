const { ActionRowBuilder, ModalBuilder, SlashCommandBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');
require('colors');
require('dotenv').config();

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('report')
		.setDescription('Send a bug report to the bot devs.'),

	usage: ['/report'],

	async execute(interaction) {
		const modal = new ModalBuilder()
			.setCustomId('bugreport')
			.setTitle('Bug & Command Abus Reporting');

		const command = new TextInputBuilder()
			.setCustomId('command')
			.setRequired(true)
			.setPlaceholder('Please only state the command name.')
			.setLabel('What command has a bug or has been abused.')
			.setStyle(TextInputStyle.Short);

		const description = new TextInputBuilder()
			.setCustomId('description')
			.setRequired(true)
			.setPlaceholder('Be sure to be as detailed as possible so the developers can take action.')
			.setLabel('Describe the bug or command abuse')
			.setStyle(TextInputStyle.Paragraph);

		const one = new ActionRowBuilder().addComponents(command);
		const two = new ActionRowBuilder().addComponents(description);

		modal.addComponents(one, two);

		await interaction.showModal(modal);
	},
};