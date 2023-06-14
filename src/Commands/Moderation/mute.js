const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

const ms = require('ms');

const { modLog } = require('../../../config.json');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('mute')
		.setDescription('Mute a member.')
		.addUserOption(option =>
			option
				.setName('target')
				.setDescription('The member to mute')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('duration')
				.setDescription('Mute duration')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('reason')
				.setDescription('The reason for muting'),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.MuteMembers)
		.setDMPermission(false),

	example: '/mute @World 1 Minute Test',

	usage: ['/mute [target] [duration] (reason)'],

	async execute(interaction) {
		const target = interaction.options.getUser('target');
		const reason = interaction.options.getString('reason') ?? 'No reason provided';
		const duration = interaction.options.getString('duration');
		const targetUser = await interaction.guild.members.fetch(target.id);
		const targetUserRolePosition = targetUser.roles.highest.position;
		const requestUserRolePosition = interaction.member.roles.highest.position;
		const botRolePosition = interaction.guild.members.me.roles.highest.position;
		const msDuration = ms(duration);
		const { default: prettyMs } = await import('pretty-ms');

		if (!targetUser) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | User doesn't exist in this server!`,
				ephemeral: true,
			});
		}

		if (target.bot) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | I can't mute a bot!`,
				ephemeral: true,
			});
		}

		if (isNaN(msDuration)) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | Mute duration can't be less than 5 seconds or more than 28 days!`,
				ephemeral: true,
			});
		}

		if (targetUserRolePosition >= requestUserRolePosition || targetUser.permissions.has(PermissionFlagsBits.Administrator)) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | You can't mute that user!`,
				ephemeral: true,
			});
		}

		if (targetUserRolePosition >= botRolePosition) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | I can't mute that user!`,
				ephemeral: true,
			});
		}

		const dur = prettyMs(msDuration, { verbose: true });

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Mute')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to mute <@${target.id}>\nDuration: **${dur}**\nReason: **${reason}**`,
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
					.setColor(interaction.client.color.red)
					.setAuthor({ name: target.tag, iconURL: target.displayAvatarURL() })
					.setTitle('Muted')
					.addFields({ name: 'Duration:', value: `**${dur}**` })
					.addFields({ name: 'Reason:', value: `**${reason}**` })
					.setTimestamp();

				await targetUser.timeout(msDuration, reason);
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
					content: `${interaction.client.emotes.error} | Confirmation not received within 30 seconds, cancelling`,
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