const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { makeRequest } = require('../../utils');

module.exports = {
	aliases: [],

	category: "Fun",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('meme')
		.setDescription('Get a meme.')
		.setDMPermission(false),
	
	example: '/meme',

	usage: ['/meme'],
				
	async execute(interaction) {
		const urls = [
			'https://meme-api.com/gimme',
		]

		const url = urls[Math.floor(Math.random() * urls.length)];

		const response = await makeRequest(url);
		const image = response.url;

		const embed = new EmbedBuilder()
            .setColor(interaction.client.color.beige)
            .setTitle("Memes")
			.setImage(image);

		await interaction.reply({
			embeds : [embed],
			ephemeral: false,
		});
	},
};