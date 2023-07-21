const { default: axios } = require('axios');
const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
require('colors');
require('dotenv').config();

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('enlarge-emoji')
		.setDescription('Make your emoji bigger.')
		.addStringOption(option =>
			option
				.setName('emoji')
				.setDescription('The emoji you would like to enlarge.')
				.setRequired(true),
		),

	example: '/enlarge-emoji <:Drink1:770094693987909632>',

	usage: ['/enlarge-emoji [emoji]'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			let emoji = interaction.options.getString('emoji')?.trim();

			if (emoji.startsWith('<') && emoji.endsWith('>')) {
				const id = emoji.match(/\d{15,}/g)[0];
				const type = await axios.get(`https://cdn.discordapp.com/emojis/${id}.gif`)
					.then(image => {
						if (image) {
							return 'gif';
						}
						else {
							return 'png';
						}
					})
					.catch(() => {
						return 'png';
					});

				emoji = `https://cdn.discordapp.com/emojis/${id}.${type}?quality=lossless`;
			}

			if (!emoji.startsWith('http') || !emoji.startsWith('https')) {
				await interaction.deleteReply();
				return await interaction.followUp({
					content: `${interaction.client.emotes.error} | You cannot enlarge default emoji.`,
					ephemeral: true,
				});
			}

			const embed = new EmbedBuilder()
				.setTimestamp()
				.setDescription(`${interaction.client.emotes.success} | Done! Your emoji has been enlarged`)
				.setImage(emoji)
				.setColor(`${interaction.client.color.grey}`)
				.setFooter({ text: 'Emoji Enlarged' });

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