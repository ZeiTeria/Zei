const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { makeRequest } = require('../../utils');

module.exports = {
	aliases: [],

	category: "Fun",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('nsfw')
		.setDescription('Hentai NSFW Commands.')
		.setDMPermission(false),
	
	example: '/nsfw',

	usage: ['/nsfw'],
				
	async execute(interaction) {
		if(!interaction.channel.nsfw) {
			await interaction.reply({
				content: `${interaction.client.emoji.error} | This command can only be used in NSFW channels.`,
				ephemeral: true,
			  });
			return;
		};

		const type = [
			'hentai','hass','hboobs',
			'paizuri','lewdneko','hyuri','hthigh','hmidriff',
			'hkitsune','tentacle','hentai_anal','futa'
		]

		const url = type[Math.floor(Math.random() * type.length)];

		const urls = `https://nekobot.xyz/api/image?type=${url}`;

		const response = await makeRequest(urls);
		const image = response.message;
		console.log(image);

		const embed = new EmbedBuilder()
            .setColor(interaction.client.color.red)
            .setTitle("NSFW")
			.setImage(image);

		await interaction.reply({
			embeds : [embed],
			ephemeral: false,
		});
	},
};