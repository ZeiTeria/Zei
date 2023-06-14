const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

const { modLog } = require('../../../config.json');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('kick')
		.setDescription('Select a member and kick them!')
		.addUserOption(option =>
			option
				.setName('target')
				.setDescription('The member to kick')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('reason')
				.setDescription('The reason for kicking'),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
		.setDMPermission(false),

	example: '/kick @World Test',

	usage: ['/kick [target] (reason)'],

	async execute(interaction) {
		const target = interaction.options.getUser('target');
		const reason = interaction.options.getString('reason') ?? 'No reason provided';
		const targetUser = await interaction.guild.members.fetch(target.id);
		const targetUserRolePosition = targetUser.roles.highest.position;
		const requestUserRolePosition = interaction.member.roles.highest.position;
		const botRolePosition = interaction.guild.members.me.roles.highest.position;

		if (!targetUser) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | User doesn't exist in this server!`,
				ephemeral: true,
			});
		}

		if (targetUserRolePosition >= requestUserRolePosition || targetUser.permissions.has(PermissionFlagsBits.Administrator)) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | You can't kick that user!`,
				ephemeral: true,
			});
		}

		if (targetUserRolePosition >= botRolePosition) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | I can't kick that user!`,
				ephemeral: true,
			});
		}

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Kick')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to kick <@${target.id}>\nReason: **${reason}**?`,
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
					.setTitle('Kicked')
					.addFields({ name: 'Reason', value: `**${reason}**` })
					.setTimestamp();

				await interaction.guild.members.kick(target);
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