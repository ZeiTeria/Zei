const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { makeRequest } = require('../../Handlers/commands');
require('colors');

module.exports = {
	aliases: [],

	category: 'Fun',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('meme')
		.setDescription('Get a meme.')
		.setDMPermission(false),

	usage: ['/meme'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const urls = [
				'https://meme-api.com/gimme',
			];

			const url = urls[Math.floor(Math.random() * urls.length)];

			const response = await makeRequest(url);
			const image = response.url;

			const embed = new EmbedBuilder()
				.setColor(interaction.client.color.beige)
				.setTitle('MEMES')
				.setImage(image);

			await interaction.editReply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` ${error}`);
			await interaction.deleteReply();
			await interaction.followUp({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};