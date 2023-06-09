const { ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: ['purge'],
	
	category: 'Moderation',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('prune')
		.setDescription('Prune up to 99 messages!')
		.addIntegerOption(option =>
			option
				.setName('amount')
				.setDescription('Number of messages to prune')
				.setRequired(true)
				.setMinValue(1)
				.setMaxValue(99)
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
		.setDMPermission(false),

	example: '/prune 10',

	usage: ['/prune [amount]', '/purge [amount]'],

	async execute(interaction) {
		const amount = interaction.options.getInteger('amount');

		const confirm = new ButtonBuilder()
			.setCustomId('confirm')
			.setLabel('Confirm Prune')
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
			ephemeral : true,
		});
	
		const collectorFilter = i => i.user.id === interaction.user.id;

		try {
	        const confirmation = await response.awaitMessageComponent({ filter: collectorFilter, time: 60000 });

            if (confirmation.customId === 'confirm') {
                await interaction.channel.bulkDelete(amount, true).catch(error => {
					console.error(error);
					confirmation.update({
						content: 'There was an error trying to prune messages in this channel!',
						ephemeral: true 
					});
				});
                await confirmation.update({
					content: `${interaction.client.emotes.success} | Done! Successfully pruned **${amount}** messages.`,
					components: [],
					ephemeral: false,
				});
            } else if (confirmation.customId === 'cancel') {
                await confirmation.update({
					content: `${interaction.client.emotes.error} | Action cancelled`,
					components: [],
					ephemeral: false,
				});
            }

        } catch (e) {
	        await interaction.editReply({
				content: `${interaction.client.emotes.error} | Confirmation not received within 1 minute, cancelling`,
				components: [],
				ephemeral: true,
			});
        }		
	},
};