const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { makeRequest } = require('../../utils');

module.exports = {
	aliases: [],

	category: "Fun",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('4k')
		.setDescription('Real NSFW Commands.')
		.setDMPermission(false),
	
	example: '/4k',

	usage: ['/4k'],
				
	async execute(interaction) {
		if(!interaction.channel.nsfw) {
			await interaction.reply({
				content: `${interaction.client.emoji.error} | This command can only be used in NSFW channels.`,
				ephemeral: true,
			  });
			return;
		};

		const type = [
			'ass','pgif','thigh','boobs','hboobs','pussy','feet','anal',
			'blowjob','gonewild','4k'
		]

		const url = type[Math.floor(Math.random() * type.length)];

		const urls = `https://nekobot.xyz/api/image?type=${url}`;

		const response = await makeRequest(urls);
		const image = response.message;

		const embed = new EmbedBuilder()
            .setColor(interaction.client.color.red)
            .setTitle("4K")
			.setImage(image);

		await interaction.reply({
			embeds : [embed],
			ephemeral: false,
		});
	},
};