const { SlashCommandBuilder } = require('discord.js');
const wait = require('node:timers/promises').setTimeout;

module.exports = {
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

		await interaction.channel.bulkDelete(amount, true).catch(error => {
			console.error(error);
			interaction.reply({ content: 'There was an error trying to prune messages in this channel!', ephemeral: true });
		});

		await interaction.reply({ content: `Successfully pruned \`${amount}\` messages.`, ephemeral: false });
		await wait(3000);
		return interaction.deleteReply();
	},
};