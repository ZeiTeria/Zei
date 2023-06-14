const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

const { modLog } = require('../../../config.json');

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
			content: `Are you sure you want to change nickname <@${target.id}>\nTo: **${nickname}**`,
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
					.setColor(interaction.client.color.blue)
					.setAuthor({ name: target.tag, iconURL: target.displayAvatarURL() })
					.setTitle('Change Nickname')
					.addFields({ name: 'From:', value: `**${targetUser.guild.nickname ?? target.username}**` })
					.addFields({ name: 'To:', value: `**${nickname}**` })
					.setTimestamp();

				if (nickname.toLowerCase() === 'default') {
					await targetUser.setNickname(null);
				}
				else {
					await targetUser.setNickname(nickname);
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