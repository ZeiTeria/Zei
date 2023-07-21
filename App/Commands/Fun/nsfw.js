const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { makeRequest } = require('../../Handlers/commands');
require('colors');

module.exports = {
	aliases: [],

	category: 'Fun',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('nsfw')
		.setDescription('Hentai NSFW Commands.')
		.setDMPermission(false),

	usage: ['/nsfw'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			if (!interaction.channel.nsfw) {
				await interaction.editReply({
					content: `${interaction.client.emotes.error} | This command can only be used in NSFW channels.`,
					ephemeral: true,
				});
				return;
			}

			const type = [
				'hentai', 'hass', 'hboobs',
				'paizuri', 'lewdneko', 'hyuri', 'hthigh', 'hmidriff',
				'hkitsune', 'tentacle', 'hentai_anal', 'futa',
			];

			const url = type[Math.floor(Math.random() * type.length)];

			const urls = `https://nekobot.xyz/api/image?type=${url}`;

			const response = await makeRequest(urls);
			const image = response.message;

			const embed = new EmbedBuilder()
				.setColor(interaction.client.color.red)
				.setTitle('🔞・NSFW')
				.setImage(image);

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