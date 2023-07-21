const { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('lock')
		.setDescription('Locks a text channel, preventing users from sending messages.')
		.addChannelOption(option =>
			option
				.setName('channel')
				.setDescription('Channel to be locked.')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('reason')
				.setDescription('The reason for locking the channel.'),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
		.setDMPermission(false),

	example: '/lock Rules Test',

	usage: ['/lock [channel] (reason)'],

	async execute(interaction) {
		const channel = interaction.options.getChannel('channel');
		const reason = interaction.options.getString('reason') ?? 'No reason provided';

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Lock')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to lock ${channel}\nReason: **${reason}**`,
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
				if (channel.type === ChannelType.GuildCategory) {
					const channels = channel.guild.channels.cache.filter(c => {
						return c && c.parentId === channel.id;
					});

					await Promise.all(channels.map(async (c) => {
						await c.permissionOverwrites.edit(c.guild.roles.everyone, {
							AttachFiles: false,
							Connect: false,
							SendMessages: false,
							SendMessagesInThreads: false,
							SendTTSMessages: false,
							SendVoiceMessages: false,
							Stream: false,
							UseApplicationCommands: false,
							UseSoundboard: false,
						});
					}));
				}
				else {
					await channel.permissionOverwrites.edit(channel.guild.roles.everyone, {
						AttachFiles: false,
						Connect: false,
						SendMessages: false,
						SendMessagesInThreads: false,
						SendTTSMessages: false,
						SendVoiceMessages: false,
						Stream: false,
						UseApplicationCommands: false,
						UseSoundboard: false,
					});
				}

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
					content: `${interaction.client.emotes.error} | Confirmation not received within 30 seconds, cancelling`,
					components: [],
				});
			}
			else {
				console.error('[ERROR]'.red + ` In ${__filename}`, error);
				await interaction.editReply({
					content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
					components: [],
				});
			}
		}
	},
};