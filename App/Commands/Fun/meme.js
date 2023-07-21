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
				// 'https://www.reddit.com/r/memes/random/.json',
			];

			const url = urls[Math.floor(Math.random() * urls.length)];

			const response = await makeRequest(url);
			const link = response.url ?? response[0].data.children[0].data.url;
			const title = response.title ?? response[0].data.children[0].data.title;
			const author = response.author ?? response[0].data.children[0].data.author;

			const embed = new EmbedBuilder()
				.setColor(interaction.client.color.beige)
				.setTitle(`💡・${title}`)
				.setURL(link)
				.setFooter({ text: `Meme From: ${author}` })
				.setImage(link);

			await interaction.editReply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
			await interaction.deleteReply();
			await interaction.followUp({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};