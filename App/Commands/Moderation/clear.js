const { ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('clear')
		.setDescription('Clear up to 100 messages!')
		.addIntegerOption(option =>
			option
				.setName('amount')
				.setDescription('Amount of messages to clear')
				.setRequired(true)
				.setMinValue(1)
				.setMaxValue(100),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
		.setDMPermission(false),

	example: '/clear 10',

	usage: ['/clear [amount]'],

	async execute(interaction) {
		const amount = interaction.options.getInteger('amount');

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Clear')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to clear **${amount}** messages`,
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
				await interaction.channel.bulkDelete(amount, true)
					.then(clearedMessages => {
						confirmation.update({
							content: `${interaction.client.emotes.success} | Done! Successfully clear **${clearedMessages.size}** messages.`,
							components: [],
						});
					})
					.catch(error => {
						console.error(error);
						confirmation.update({
							content: `${interaction.client.emotes.error} | There was an error trying to clear messages in this channel!`,
							components: [],
						});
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