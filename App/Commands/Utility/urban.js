const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('urban')
		.setDescription('Look up definitions on Urban Dictionary.')
		.addStringOption(option =>
			option.setName('term')
				.setDescription('The word or phrase to look up on Urban Dictionary.')
				.setRequired(true),
		),

	example: '/urban hello',

	usage: ['/urban [term]'],

	async execute(interaction) {
		try {
			const term = interaction.options.getString('term');
			const query = new URLSearchParams({ term });
			const response = await fetch(`https://api.urbandictionary.com/v0/define?${query}`);
			const data = await response.json();

			const definitions = data.list;

			if (!definitions.length) {
				return interaction.reply({
					content: `${interaction.client.emotes.error} | No results found for **${term}**.`,
					ephemeral: true,
				});
			}

			const trim = (str, max) => (str.length > max ? `${str.slice(0, max - 3)}...` : str);

			const answer = definitions.reduce((mostThumbsUp, current) => {
				if (current.thumbs_up > mostThumbsUp.thumbs_up) {
					return current;
				}
				else {
					return mostThumbsUp;
				}
			}, definitions[0]);

			const embed = new EmbedBuilder()
				.setColor(interaction.client.color.yellow)
				.setTitle(`📚・${answer.word}`)
				.setURL(answer.permalink)
				.addFields(
					{ name: 'Definition', value: trim(answer.definition, 1024) },
					{ name: 'Example', value: trim(answer.example, 1024) },
					{ name: 'Rating', value: `${answer.thumbs_up} thumbs up. ${answer.thumbs_down} thumbs down.` },
				);

			interaction.reply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
			interaction.reply({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};