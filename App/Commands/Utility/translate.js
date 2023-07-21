const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const translate = require('@iamtraction/google-translate');
require('colors');
require('dotenv').config();

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('translate')
		.setDescription('Translate word.')
		.addStringOption(option =>
			option
				.setName('message')
				.setDescription('Text to be translate.')
				.setRequired(true),
		)
		.addStringOption(option =>
			option
				.setName('language')
				.setDescription('Translate to:')
				.setAutocomplete(true)
				.setRequired(true),
		),

	example: '/translate Hello Latin',

	usage: ['/translate [text] [language]'],

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'language') {
			choices = [
				{ name: 'English', value: 'en' },
				{ name: 'Latin', value: 'la' },
				{ name: 'French', value: 'fr' },
				{ name: 'German', value: 'de' },
				{ name: 'Italian', value: 'it' },
				{ name: 'Portugese', value: 'pt' },
				{ name: 'Spanish', value: 'es' },
				{ name: 'Greek', value: 'gl' },
				{ name: 'Russian', value: 'ru' },
				{ name: 'Japanese', value: 'ja' },
				{ name: 'Korea', value: 'ko' },
				{ name: 'Arabic', value: 'ar' },
				{ name: 'Indonesian', value: 'id' },
				{ name: 'Chinese (Simplified)', value: 'zh-CN' },
				{ name: 'Chinese (Traditional)', value: 'zh-TW' },
			];
		}

		const filtered = choices.filter(choice => choice.name.toLowerCase().includes(focusedOption.value.toLowerCase()));

		let options;
		if (filtered.length > 25) {
			options = filtered.slice(0, 25);
		}
		else {
			options = filtered;
		}

		const mappedChoices = options.map(choice => ({
			name: choice.name,
			value: choice.value,
		}));

		await interaction.respond(mappedChoices);
	},

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const message = interaction.options.getString('message');
			const language = interaction.options.getString('language');

			const response = await translate(message, { to: `${language}` });

			const embed = new EmbedBuilder()
				.setTitle('・Translate Success')
				.setDescription(`From **${response.from.language.iso}** to **${language}**`)
				.setColor(interaction.client.color.green)
				.addFields({ name: 'Original text: ', value: `${message}` })
				.addFields({ name: 'Translated text: ', value: `${response.text}` });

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