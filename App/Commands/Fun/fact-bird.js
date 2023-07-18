const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { makeRequest } = require('../../Handlers/commands');
require('colors');

module.exports = {
	aliases: [],

	category: 'Fun',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('fact-bird')
		.setDescription('Random Bird Fact.')
		.setDMPermission(false),

	usage: ['/fact-bird'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const urls = [
				'https://some-random-api.ml/facts/bird',
			];

			const url = urls[Math.floor(Math.random() * urls.length)];

			const response = await makeRequest(url);
			const fact = response.fact;

			const embed = new EmbedBuilder()
				.setColor(interaction.client.color.blue)
				.setTitle('💡・Random Bird Fact')
				.setDescription(`${fact}`);

			await interaction.editReply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red, error);
			await interaction.deleteReply();
			await interaction.followUp({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};