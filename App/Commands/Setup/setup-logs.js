const { ChannelType, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
const logSchema = require('../../Databases/Models/logs');
require('colors');

module.exports = {
	aliases: [],

	category: 'Setup',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('setup-logs')
		.setDescription('Set up channel for the audit logs.')
		.addChannelOption(option =>
			option
				.setName('channel')
				.setDescription('Channel for logging messages.')
				.addChannelTypes(ChannelType.GuildText)
				.setRequired(true),
		)
		.setDMPermission(false)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

	example: '/setup-logs logs',

	usage: ['/setup-logs [channel]'],

	async execute(interaction) {
		const { client, guildId, options } = interaction;

		const channel = options.getChannel('channel');
		const embed = new EmbedBuilder().setTimestamp();

		try {
			const data = await logSchema.findOne({ Guild: guildId });

			if (!data) {
				await logSchema.create({
					Guild: guildId,
					Channel: channel.id,
				});

				embed
					.setDescription('Data was successfully sent to the database.')
					.setColor(client.color.green);
			}
			else {
				await logSchema.findOneAndDelete({ Guild: guildId });

				await logSchema.create({
					Guild: guildId,
					Channel: channel.id,
				});

				embed
					.setDescription('Old data was successfully replaced with the new data.')
					.setColor(client.color.green);
			}

			await interaction.reply({
				embeds: [embed],
				ephemeral: true,
			});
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