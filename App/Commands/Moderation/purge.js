const { ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('purge')
		.setDescription('Clear up to 100 messages that contain specific words!')
		.addIntegerOption(option =>
			option
				.setName('amount')
				.setDescription('Amount of messages to purge')
				.setRequired(true)
				.setMinValue(1)
				.setMaxValue(100),
		)
		.addStringOption(option =>
			option
				.setName('word')
				.setDescription('Filter Word')
				.setRequired(true),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
		.setDMPermission(false),

	example: '/purge 10 Done',

	usage: ['/purge [amount] [word'],

	async execute(interaction) {
		const amount = interaction.options.getInteger('amount');
		const word = interaction.options.getString('word');

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Purge')
			.setStyle(ButtonStyle.Danger);

		const cancel = new ButtonBuilder()
			.setCustomId('cancel')
			.setLabel('Cancel')
			.setStyle(ButtonStyle.Secondary);

		const row = new ActionRowBuilder()
			.addComponents(cancel, confirm);

		const response = await interaction.reply({
			content: `Are you sure you want to purge messages that contain the word "${word}"?\nThis will affect up to **${amount}** messages.`,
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
				const messages = await interaction.channel.messages.fetch({ limit: amount });
				const filteredMessages = word ? messages.filter(msg => msg.content.includes(word)) : messages;
				await interaction.channel.bulkDelete(filteredMessages, true)
					.then(clearedMessages => {
						confirmation.update({
							content: `${interaction.client.emotes.success} | Done! Successfully purge **${clearedMessages.size}** messages.`,
							components: [],
						});
					})
					.catch(error => {
						console.error(error);
						confirmation.update({
							content: `${interaction.client.emotes.error} | There was an error trying to purge messages in this channel!`,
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