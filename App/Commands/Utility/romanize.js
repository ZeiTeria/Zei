const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const langDetector = require('lang-detector');
require('colors');
require('dotenv').config();

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('romanize')
		.setDescription('Romanized word.')
		.addStringOption(option =>
			option
				.setName('message')
				.setDescription('Text to be romanized.')
				.setRequired(true),
		)
		.setDMPermission(false),

	example: '/romanize こんにちは',

	usage: ['/romanize [text]'],

	isTest: true,

	async execute(interaction) {
		try {
			await interaction.deferReply();

			const message = interaction.options.getString('message');

			const language = langDetector.detect(message);

			const embed = new EmbedBuilder()
				.setTitle('Romanize Success')
				.setDescription(`**${language}**`)
				.setColor(interaction.client.color.green)
				.addFields({ name: 'Original text: ', value: `${message}` })
				.addFields({ name: 'Romanized text: ', value: 'Test' });

			await interaction.editReply({
				embeds: [embed],
				ephemeral: false,
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` ${error}`);
			await interaction.deleteReply();
			await interaction.followUp({
				content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
				ephemeral: true,
			});
		}
	},
};