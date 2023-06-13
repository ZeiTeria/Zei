const { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

const { modLog } = require('../../../config.json');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('unlock')
		.setDescription('Unlocks a text channel, allowing users to send messages.')
		.addChannelOption(option =>
			option
				.setName('channel')
				.setDescription('Channel to be unlocked.')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('reason')
				.setDescription('The reason for unlocking the channel.'),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
		.setDMPermission(false),

	example: '/unlock Rules Test',

	usage: ['/unlock [channel] (reason)'],

	isPrivate: true,

	async execute(interaction) {
		const channel = interaction.options.getChannel('channel');
		const reason = interaction.options.getString('reason') ?? 'No reason provided';

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Unlock')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to unlock <#${channel.id}>\nReason: **${reason}**`,
			components: [row],
			ephemeral: true,
		});

		const collectorFilter = i => i.user.id === interaction.user.id;

		try {
			const confirmation = await response.awaitMessageComponent({
				filter: collectorFilter,
				time: 30000,
			});

			if (confirmation.customId === 'confirm') {
				const embed = new EmbedBuilder()
					.setColor(interaction.client.color.green)
					.setTitle('Unlock a channel')
					.setDescription(`<#${channel.id}>`)
					.addFields({ name: 'Reason', value: `**${reason}**` })
					.setTimestamp();

				if (channel.type === ChannelType.GuildText) {
					await channel.permissionOverwrites.edit(channel.guild.roles.everyone, {
						SendMessages: null,
					});
				}
				else if (channel.type === ChannelType.GuildVoice) {
					await channel.permissionOverwrites.edit(channel.guild.roles.everyone, {
						Connect: null,
					});
				}
				else if (channel.type === ChannelType.GuildCategory) {
					const channels = channel.guild.channels.cache.filter(c =>
						c.type === ChannelType.GuildText || c.type === ChannelType.GuildVoice,
					);
					await Promise.all(channels.map(async (c) => {
						if (c.type === ChannelType.GuildText) {
							await c.permissionOverwrites.edit(c.guild.roles.everyone, {
								SendMessages: null,
							});
						}
						else if (c.type === ChannelType.GuildVoice) {
							await c.permissionOverwrites.edit(c.guild.roles.everyone, {
								Connect: null,
							});
						}
					}));
				}

				await interaction.client.channels.cache.get(modLog).send({ embeds: [embed] });
				await confirmation.update({
					content: `${interaction.client.emotes.success} | Done!`,
					components: [],
				});
			}
			else if (confirmation.customId === 'cancel') {
				await confirmation.update({
					content: `${interaction.client.emotes.error} | Action cancelled`,
					components: [],
				});
			}
		}
		catch (error) {
			if (error.code === 'INTERACTION_COLLECTOR_TIME' || error.code === 'InteractionCollectorError') {
				await interaction.editReply({
					content: `${interaction.client.emotes.error} | Confirmation not received within 1 minute, cancelling`,
					components: [],
				});
			}
			else {
				console.error(error);
				await interaction.editReply({
					content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
					components: [],
				});
			}
		}
	},
};