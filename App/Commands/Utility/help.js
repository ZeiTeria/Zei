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
		.setDescription('Display a list of available commands and their usage for Zei.')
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
				'Game',
				'Moderation',
				'Music',
				'Setup',
				'Utility',
			];
		}

		if (process.env.CLIENT !== '1130008571548012585') choices.push('Developer');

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
		let folder = interaction.options.getString('category');
		folder = folder.charAt(0).toUpperCase() + folder.slice(1).toLowerCase();

		try {
			if (folder === 'Developer' && interaction.user.id !== userId) {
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
		}
		catch (error) {
			if (error.code === 'ENOENT') {
				await interaction.reply({
					content: `${interaction.client.emotes.error} | There is no ${folder} category.`,
					ephemeral: true,
				});
			}
			else {
				console.error('[ERROR]'.red, error);
				await interaction.reply({
					content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
					ephemeral: true,
				});
			}
		}
	},
};