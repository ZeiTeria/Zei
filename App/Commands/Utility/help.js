const { EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const userId = process.env.USER;

module.exports = {
	aliases: [],

	category: 'Utility',

	cooldown: 5,

	data: new SlashCommandBuilder()
		.setName('help')
		.setDescription('Display a list of available commands and their usage.')
		.addStringOption(option =>
			option
				.setName('category')
				.setDescription('Category Type')
				.setRequired(true)
				.setAutocomplete(true),
		),

	example: '/help Utility',

	usage: ['/help [category]'],

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'category') {
			choices = [
				'Fun',
				'Moderation',
				'Music',
				'Private',
				'Setup',
				'Utility',
			];
		}

		const filtered = choices.filter(choice => choice.startsWith(focusedOption.value));
		await interaction.respond(
			filtered.map(choice => ({ name: choice, value: choice })),
		);
	},

	async execute(interaction) {
		const folder = interaction.options.getString('category');

		if (folder === 'Private' && interaction.user.id !== userId) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | This command can only be used by certain users.`,
				ephemeral: true,
			});
		}
		else if ((folder === 'Moderation' || folder === 'Setup') && (!interaction.member.permissions.has(PermissionFlagsBits.Administrator))) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | This command can only be used by admin.`,
				ephemeral: true,
			});
		}

		const embed = new EmbedBuilder()
			.setTitle(`**${folder}** Commands`)
			.setDescription(`Display a list of available ${folder} commands and their usage.`)
			.setColor(interaction.client.color.yellow)
			.setThumbnail('https://cdn.dribbble.com/users/3571186/screenshots/6979987/_1.gif')
			.setTimestamp();

		const commands = [];
		const commandsPath = path.join(__dirname, `../../Commands/${folder}`);
		const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

		for (const file of commandFiles) {
			const filePath = path.join(commandsPath, file);
			const command = require(filePath);
			if (command.isTest) {
				continue;
			}
			commands.push({
				category: command.category,
				description: command.data.description,
				example: command.example,
				name: command.data.name,
				usage: command.usage,
			});
		}

		for (const command of commands) {
			const fields = [
				{ name: 'Description', value: command.description },
				{ name: 'Usage', value: `**${Array.isArray(command.usage) ? command.usage.join(', ') : command.usage}**` },
			];

			if (command.example) {
				fields.push({ name: 'Example', value: `**${command.example}**` });
			}

			embed.addFields({ name: command.name, value: fields.map(field => `• ${field.name}: ${field.value}`).join('\n') });
		}

		interaction.reply({
			embeds: [embed],
			ephemeral: false,
		});
	},
};