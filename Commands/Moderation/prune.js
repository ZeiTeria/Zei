const { ButtonBuilder, ButtonStyle ,SlashCommandBuilder } = require('discord.js');
const wait = require('node:timers/promises').setTimeout;

module.exports = {
	aliases: ['purge','delete'],
	data: new SlashCommandBuilder()
		.setName('prune')
		.setDescription('Prune up to 99 messages.')
		.addIntegerOption(option =>
			option.setName('amount')
				.setDescription('Number of messages to prune')
				.setRequired(true)
				.setMinValue(1)
				.setMaxValue(100)),
	category: 'moderation',
	cooldown: 10,
	async execute(interaction) {
		const amount = interaction.options.getInteger('amount');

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
			content: `Are you sure you want to kick ${target.username} for reason: ${reason}?`,
			components: [row],
		});
	
		const collectorFilter = i => i.user.id === interaction.user.id;

		try {
	        const confirmation = await response.awaitMessageComponent({ filter: collectorFilter, time: 60000 });

            if (confirmation.customId === 'confirm') {
                await interaction.channel.bulkDelete(amount, true).catch(error => {
					console.error(error);
					interaction.reply({ content: 'There was an error trying to prune messages in this channel!', ephemeral: true });
				});
                await confirmation.update({ content: 'Done! Successfully pruned \`${amount}\` messages.', components: [] });
				await wait(3000);
				return interaction.deleteReply();
            } else if (confirmation.customId === 'cancel') {
                await confirmation.update({ content: 'Action cancelled', components: [] });
            }

        } catch (e) {
	        await interaction.editReply({ content: 'Confirmation not received within 1 minute, cancelling', components: [] });
        }

		

		
	},
};