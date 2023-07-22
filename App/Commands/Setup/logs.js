const { ChannelType, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
const logSchema = require('../../Databases/Models/logs');
require('colors');

module.exports = {
	aliases: [],

	category: 'Setup',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('logs')
		.setDescription('Set up channel for Audit logging.')
		.addSubcommand(subcommand =>
			subcommand
				.setName('setup')
				.setDescription('Save the channel to database.')
				.addChannelOption(option =>
					option
						.setName('channel')
						.setDescription('Channel for logging audit.')
						.addChannelTypes(ChannelType.GuildText)
						.setRequired(true),
				),
		)
		.addSubcommand(subcommand =>
			subcommand
				.setName('remove')
				.setDescription('Remove the channel from database.'),
		)
		.addSubcommand(subcommand =>
			subcommand
				.setName('show')
				.setDescription('Show the current Audit Logs channel.'),
		)
		.setDMPermission(false)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

	example: '/logs setup #Audit-Logs',

	usage: ['/logs setup [channel]', '/logs remove'],

	async execute(interaction) {
		const { client, guildId, options } = interaction;

		const subCommand = options.getSubcommand();
		const channel = options.getChannel('channel');
		const embed = new EmbedBuilder().setTimestamp();
		const data = await logSchema.findOne({ Guild: guildId });
		switch (subCommand) {
			case 'setup':
				try {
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
				break;
			case 'remove':
				try {
					if (!data) {
						return interaction.reply({
							content: `${interaction.client.emotes.error} | This server doesn't have have Audit Logs channel in my database.`,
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
				break;
			case 'show':
				try {
					if (!data) {
						return interaction.reply({
							content: `${interaction.client.emotes.error} | This server doesn't have have Audit Logs channel in my database.`,
							ephemeral: true,
						});
					}
					else {
						const channelId = data.Channel;

						embed
							.setDescription(`Audit logs channel for **${interaction.guild}**:<#${channelId}>`)
							.setColor(client.color.blue);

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
				break;
		}
	},
};