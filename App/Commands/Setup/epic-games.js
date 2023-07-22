const { ChannelType, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
const epicGameSchema = require('../../Databases/Models/epicGames');
require('colors');

module.exports = {
	aliases: [],

	category: 'Setup',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('epic-games')
		.setDescription('Set up channel for the free epic games notification.')
		.addSubcommand(subcommand =>
			subcommand
				.setName('setup')
				.setDescription('Save the channel to database.')
				.addChannelOption(option =>
					option
						.setName('channel')
						.setDescription('Channel for sending the notifications.')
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
				.setDescription('Show the current Epic Games notification channel.'),
		)
		.setDMPermission(false)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

	example: '/epic-games setup #Notification',

	usage: ['/epic-games setup [channel]', '/epic-games remove', '/epic-games show'],

	async execute(interaction) {
		const { client, guildId, options } = interaction;

		const subCommand = options.getSubcommand();
		const channel = options.getChannel('channel');
		const embed = new EmbedBuilder().setTimestamp();
		const data = await epicGameSchema.findOne({ Guild: guildId });
		switch (subCommand) {
			case 'setup':
				try {
					if (!data) {
						await epicGameSchema.create({
							Guild: guildId,
							Channel: channel.id,
						});

						embed
							.setDescription('Data was successfully sent to the database.')
							.setColor(client.color.green);
					}
					else {
						await epicGameSchema.findOneAndDelete({ Guild: guildId });

						await epicGameSchema.create({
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
							content: `${interaction.client.emotes.error} | This server doesn't have have Epic Games notifications channel in my database.`,
							ephemeral: true,
						});
					}
					else {
						await epicGameSchema.findOneAndDelete({ Guild: guildId });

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
							content: `${interaction.client.emotes.error} | This server doesn't have have Epic Games notifications channel in my database.`,
							ephemeral: true,
						});
					}
					else {
						const channelId = data.Channel;

						embed
							.setDescription(`Epic Games notification channel for **${interaction.guild}**:<#${channelId}>`)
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