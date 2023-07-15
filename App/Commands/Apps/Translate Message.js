const { ApplicationCommandType, ContextMenuCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Apps',

	cooldown: 0,

	data: new ContextMenuCommandBuilder()
		.setName('Translate Message')
		.setType(ApplicationCommandType.Message)
		.setDMPermission(false),

	async execute(interaction) {
		const target = interaction.targetMessage;

		await interaction.reply({
			content: `Original Message: ${target}\nTranslated Message: ....`,
			ephemeral: true,
		});
	},
};