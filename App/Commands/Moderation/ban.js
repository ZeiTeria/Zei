const { ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('ban')
		.setDescription('Ban a member from the server.')
		.addUserOption(option =>
			option
				.setName('target')
				.setDescription('The member to ban')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('reason')
				.setDescription('The reason for banning'),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
		.setDMPermission(false),

	example: '/ban @World Test',

	usage: ['/ban [target] (reason)'],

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
				content: `${interaction.client.emotes.error} | You can't ban that user!`,
				ephemeral: true,
			});
		}

		if (targetUserRolePosition >= botRolePosition) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | I can't ban that user!`,
				ephemeral: true,
			});
		}

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Ban')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to ban ${target}\nReason: **${reason}**?`,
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
				await interaction.guild.members.ban(target);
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