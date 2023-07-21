const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { makeRequest } = require('../../Handlers/commands');
require('colors');

module.exports = {
	aliases: [],

	category: 'Fun',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('4k')
		.setDescription('Real NSFW Commands.')
		.setDMPermission(false),

	usage: ['/4k'],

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
				'ass', 'pgif', 'thigh', 'boobs', 'hboobs', 'pussy', 'feet', 'anal',
				'blowjob', 'gonewild', '4k',
			];

			const url = type[Math.floor(Math.random() * type.length)];

			const urls = `https://nekobot.xyz/api/image?type=${url}`;

			const response = await makeRequest(urls);
			const image = response.message;

			const embed = new EmbedBuilder()
				.setColor(interaction.client.color.red)
				.setTitle('🔞・4K')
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