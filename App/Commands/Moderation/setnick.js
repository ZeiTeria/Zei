const { ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('setnick')
		.setDescription('Change nickname.')
		.addStringOption(option =>
			option
				.setName('nickname')
				.setDescription('The new nickname / default')
				.setRequired(true),
		)
		.addUserOption(option =>
			option
				.setName('target')
				.setDescription('The member whose nickname will be changed'),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageNicknames)
		.setDMPermission(false),

	example: '/setnick @World [/]World',

	usage: ['/setnick (target) [nickname]'],

	async execute(interaction) {
		const target = interaction.options.getUser('target') || interaction.user;
		const nickname = interaction.options.getString('nickname');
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

		if (target.bot) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | I can't change bot nickname!`,
				ephemeral: true,
			});
		}

		if (targetUserRolePosition >= requestUserRolePosition || targetUser.permissions.has(PermissionFlagsBits.Administrator)) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | You can't change that user nickname!`,
				ephemeral: true,
			});
		}

		if (targetUserRolePosition >= botRolePosition) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | I can't change that user nickname!`,
				ephemeral: true,
			});
		}

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Change Nickname')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to change nickname ${target}\nTo: **${nickname}**`,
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
				if (nickname.toLowerCase() === 'default') {
					await targetUser.setNickname(null);
				}
				else {
					await targetUser.setNickname(nickname);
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