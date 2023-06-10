const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const mal = require('mal-scraper');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('mal')
		.setDescription('Searches for anime information on MyAnimeList.')
		.addStringOption(option =>
            option.setName('query')
                .setDescription('The anime title to search for.')
                .setRequired(true)
        ),

    example: '/mal Slime',

	usage: ['/mal [query]'],
	
	async execute(interaction) {
		const query = interaction.options.getString('query');
        mal.getInfoFromName(query)
			.then((data) => {
                const embed = new EmbedBuilder()
                .setColor(interaction.client.color.blue)
                .setTitle(`MyAnimeList search result for ${query}`)
                .setURL(data.url)
                .setThumbnail(data.picture)
                .addFields({
                    name:'Title', 
                    value:`**English Title:** ${data.englishTitle}
                    **Japanese Title:** ${data.japaneseTitle}`
                })
                .addFields({
                    name:'Information', 
                    value:`**Type:** ${data.type}
                    **Episodes:** ${data.episodes}
                    **Aired:** ${data.aired}
                    **Rating:** ${data.rating}
                    **Genres:** ${data.genres}
                    **Status:** ${data.status}`
                })
                .addFields({
                    name:'Score', 
                    value:`**Score:** ${data.score}
                    **Score Stats:** ${data.scoreStats}
                    **Rank:** ${data.ranked}
                    **Popularity:** ${data.popularity}`
                })

                interaction.reply({
                    embeds: [embed],
                    ephemeral: false,
                });
			}).catch(err => {
				console.error(err);
				interaction.reply({
					content: `${interaction.client.emotes.error} | An error occurred while searching for the anime.`,
					ephemeral: true,
				});
			});
	},
};