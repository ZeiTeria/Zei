const { ApplicationCommandType, ContextMenuCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Apps',

	data: new ContextMenuCommandBuilder()
		.setName('Translate Message')
		.setType(ApplicationCommandType.Message)
		.setDMPermission(false),

	isTest: true,

	async execute(interaction) {
		const target = interaction.targetMessage;

		await interaction.reply({
			content: `Original Message: ${target}\nTranslated Message: ....`,
			ephemeral: true,
		});
	},
};