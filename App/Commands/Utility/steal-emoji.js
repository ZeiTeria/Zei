const { default: axios } = require('axios');
const { EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('colors');
require('dotenv').config();

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('steal-emoji')
		.setDescription('Adds a given emoji to the server.')
		.addStringOption(option =>
			option
				.setName('emoji')
				.setDescription('The emoji you would like to add tot the server.')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('name')
				.setDescription('The name of your emoji.')
				.setRequired(true),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

	example: '/steal-emoji <:Drink1:770094693987909632> Drink',

	usage: ['/steal-emoji [emoji] [name]'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			let emoji = interaction.options.getString('emoji')?.trim();
			const name = interaction.options.getString('name');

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
					content: `${interaction.client.emotes.error} | You cannot steal default emoji.`,
					ephemeral: true,
				});
			}

			interaction.guild.emojis.create({
				attachment: `${emoji}`,
				name: `${name}`,
			})
				.then(emote => {
					const embed = new EmbedBuilder()
						.setTimestamp()
						.setDescription(`${interaction.client.emotes.success} | Done! Your emoji has been added`)
						.setImage(emote)
						.setColor(`${interaction.client.color.grey}`)
						.setFooter({ text: `${name} Emoji Added` });

					return interaction.editReply({
						embeds: [embed],
						ephemeral: false,
					});
				})
				.catch(error => {
					console.error('[ERROR]'.red + ` In ${__filename}`, error);
					interaction.deleteReply();
					return interaction.followUp({
						content: `${interaction.client.emotes.error} | You cannot add this emoji because you have reached your server emoji limit.`,
						ephemeral: true,
					});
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