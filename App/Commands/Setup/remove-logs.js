const { EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
const logSchema = require('../../Databases/Models/logs');
require('colors');

module.exports = {
	aliases: [],

	category: 'Setup',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('remove-logs')
		.setDescription('Remove channel for the audit logs.')
		.setDMPermission(false)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

	usage: ['/remove-logs'],

	async execute(interaction) {
		const { client, guildId } = interaction;

		const embed = new EmbedBuilder().setTimestamp();

		try {
			const data = await logSchema.findOne({ Guild: guildId });

			if (!data) {
				return interaction.reply({
					content: `${interaction.client.emotes.error} | You don't have audit logs channel in my database.`,
					ephemeral: true,
				});
			}
			else {
				await logSchema.findOneAndDelete({ Guild: guildId });

				embed
					.setDescription('Data successfully removed.')
					.setColor(client.color.green);

				return await interaction.reply({
					embeds: [embed],
					ephemeral: true,
				});
			}
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
			await interaction.reply({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};