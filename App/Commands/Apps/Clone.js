const { ApplicationCommandType, ContextMenuCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { cloneMsg } = require('../../Handlers/clone');
require('colors');

module.exports = {
	aliases: [],

	category: 'Apps',

	data: new ContextMenuCommandBuilder()
		.setName('Clone')
		.setType(ApplicationCommandType.Message)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
		.setDMPermission(false),

	async execute(interaction) {
		try {
			await interaction.deferReply({
				ephemeral: true,
			});

			const message = await interaction.channel.messages.fetch(interaction.targetId);
			const channel = interaction.channel;

			try {
				await cloneMsg({
					message: message,
					channel: channel,
					spoof: true,
				});
			}
			catch (error) {
				console.error('[ERROR]'.red + ` In ${__filename}`, error);
				return await interaction.editReply({
					content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
					ephemeral: true,
				});
			}

			await interaction.editReply({
				content: `${interaction.client.emotes.success} | Done!`,
				ephemeral: true,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
			await interaction.editReply({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};