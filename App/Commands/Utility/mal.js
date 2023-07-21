const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const mal = require('mal-scraper');
require('colors');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('mal')
		.setDescription('Search for anime information on MyAnimeList.')
		.addStringOption(option =>
			option.setName('query')
				.setDescription('The anime title to search for.')
				.setRequired(true),
		),

	example: '/mal Slime',

	usage: ['/mal [query]'],

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const query = interaction.options.getString('query');
			mal.getInfoFromName(query)
				.then((data) => {
					const embed = new EmbedBuilder()
						.setColor(interaction.client.color.blue)
						.setTitle(`🔍・MyAnimeList search result for ${query}`)
						.setURL(data.url)
						.setThumbnail(data.picture)
						.addFields({
							name: 'TITLE',
							value: `**English Title:** ${data.englishTitle}
                    **Japanese Title:** ${data.japaneseTitle}`,
						})
						.addFields({
							name: 'INFORMATION',
							value: `**Type:** ${data.type}
                    **Episodes:** ${data.episodes}
                    **Aired:** ${data.aired}
                    **Rating:** ${data.rating}
                    **Genres:** ${data.genres}
                    **Status:** ${data.status}`,
						})
						.addFields({
							name: 'SCORE',
							value: `**Score:** ${data.score}
                    **Score Stats:** ${data.scoreStats}
                    **Rank:** ${data.ranked}
                    **Popularity:** ${data.popularity}`,
						});

					interaction.editReply({
						embeds: [embed],
						ephemeral: false,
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