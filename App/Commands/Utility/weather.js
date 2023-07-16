const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const weather = require('weather-js');

module.exports = {
	aliases: [],

	category: 'Utility',

	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('weather')
		.setDescription('Show weather information.')
		.addStringOption(option =>
			option
				.setName('location')
				.setDescription('The location to check the weather of.')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('degree')
				.setDescription('Select what degree type you would like')
				.setAutocomplete(true),
		),

	example: '/weather London Celcius',

	usage: ['/weather [location] (degreeType)'],

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'degree') {
			choices = [
				'Celcius',
				'Fahrenheit',
				'Kelvin',
			];
		}

		const filtered = choices.filter(choice => choice.toLowerCase().includes(focusedOption.value.toLowerCase()));

		let options;
		if (filtered.length > 25) {
			options = filtered.slice(0, 25);
		}
		else {
			options = filtered;
		}

		const mappedChoices = options.map(choice => ({
			name: choice,
			value: choice,
		}));

		await interaction.respond(mappedChoices);
	},

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const location = interaction.options.getString('location');
			const degreeType = interaction.options.getString('degree') || 'Celcius';

			const degree = degreeType.charAt(0);

			await weather.find({ search: `${location}`, degreeType: `${degree}` }, async (error, result) => {
				setTimeout(() => {
					if (error) {
						interaction.deleteReply();
						return interaction.followUp({
							content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
							ephemeral: true,
						});
					}

					if (result.length === 0) {
						interaction.deleteReply();
						return interaction.followUp({
							content: `${interaction.client.emotes.error} | I couldn't find the weather of ${location}.`,
							ephemeral: true,
						});
					}

					const temp = result[0].current.temperature;
					const type = result[0].current.skytext;
					const name = result[0].location.name;
					const feel = result[0].current.feelslike;
					const icon = result[0].current.imageUrl;
					const wind = result[0].current.winddisplay;
					const day = result[0].current.day;
					const alert = result[0].location.alert || 'None';

					const embed = new EmbedBuilder()
						.setColor(interaction.client.color.blue)
						.setTitle(`Current Weather Of ${name}`)
						.setThumbnail(icon)
						.setTimestamp()
						.addFields(
							{ name: 'Temperature', value: `${temp} ${degree}`, inline: true },
							{ name: 'Feels Like', value: `${feel} ${degree}`, inline: true },
							{ name: 'Weather', value: `${type}`, inline: true },
							{ name: 'Current Alerts', value: `${alert}`, inline: true },
							{ name: 'Week Day', value: `${day}`, inline: true },
							{ name: 'Wind Speed & Direction', value: `${wind}`, inline: true },
						);

					return interaction.editReply({
						embeds: [embed],
						ephemeral: false,
					});
				}, 5000);
			});
		}
		catch (error) {
			console.error('[ERROR]'.red, error);
			await interaction.deleteReply();
			await interaction.followUp({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};