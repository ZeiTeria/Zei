const { ChannelType, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
const epicGamesSchema = require('../../Models/epicGames');
const { checkAndSendNotification } = require('../../Handlers/epic-games');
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
				.setDescription('Setup the notification')
				.addChannelOption(option =>
					option
						.setName('channel')
						.setDescription('Channel for sending notifications.')
						.addChannelTypes(ChannelType.GuildText)
						.setRequired(true),
				),
		)
		.addSubcommand(subcommand =>
			subcommand
				.setName('remove')
				.setDescription('Remove the notification from database'),
		)
		.setDMPermission(false)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

	example: '/epic-games notification',

	usage: ['/epic-games [channel]'],

	async execute(interaction) {
		const { client, guildId, options } = interaction;

		const subCommand = options.getSubcommand();
		const channel = options.getChannel('channel');
		const embed = new EmbedBuilder().setTimestamp();
		const data = await epicGamesSchema.findOne({ Guild: guildId });
		switch (subCommand) {
			case 'setup':
				try {
					if (!data) {
						await epicGamesSchema.create({
							Guild: guildId,
							Channel: channel.id,
						});

						embed
							.setDescription('Data was successfully sent to the database.')
							.setColor(client.color.green);
					}
					else {
						await epicGamesSchema.findOneAndDelete({ Guild: guildId });

						await epicGamesSchema.create({
							Guild: guildId,
							Channel: channel.id,
						});

						embed
							.setDescription('Old data was successfully replaced with the new data.')
							.setColor(client.color.green);
					}

					checkAndSendNotification(client, guildId);

					await interaction.reply({
						embeds: [embed],
						ephemeral: true,
					});
				}
				catch (error) {
					console.error('[ERROR]'.red, error);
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
							content: `${interaction.client.emotes.error} | You don't have audit logs channel in my database.`,
							ephemeral: true,
						});
					}
					else {
						await epicGamesSchema.findOneAndDelete({ Guild: guildId });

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
					console.error('[ERROR]'.red, error);
					await interaction.reply({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}
				break;
		}
	},
};