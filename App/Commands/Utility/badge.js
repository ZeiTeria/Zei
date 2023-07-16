const { SlashCommandBuilder } = require('discord.js');
require('colors');
require('dotenv').config();

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('badge')
		.setDescription('Check who has rare badges within your server.')
		.addStringOption(option =>
			option
				.setName('name')
				.setDescription('The rare badge to index.')
				.setAutocomplete(true)
				.setRequired(true),
		)
		.setDMPermission(false),

	example: '/badge Staff',

	usage: ['/badge [name]'],

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'name') {
			choices = [
				{ name: 'Staff', value: 'Staff' },
				{ name: 'Partner', value: 'Partner' },
				{ name: 'Certified Moderator', value: 'CertifiedModerator' },
				{ name: 'Hypesquad', value: 'Hypequad' },
				{ name: 'Verified Bot', value: 'VerifiedBot' },
				{ name: 'Early Supporter', value: 'PremiumEarlySupporter' },
				{ name: 'Verified Bot Deveploper', value: 'VerifiedDeveloper' },
				{ name: 'Active Developer', value: 'ActiveDeveloper' },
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

			const name = interaction.options.getString('name');

			const members = [];

			await interaction.guild.members.cache.forEach(async member => {
				if (member.user.flags.toArray().includes(name)) {
					members.push(member);
				}
			});

			if (members.length === 0) {
				members.push('None');
			}

			try {
				await interaction.editReply({
					content: `The people with the **${name}** badge within this server:\n\n> ${members.join('\n> ')} `,
					ephemeral: false,
				});
			}
			catch (error) {
				console.error('[ERROR]'.red, error);
				await interaction.deleteReply();
				await interaction.followUp({
					content: `${interaction.client.emotes.error} | There are **too many** people with the ${name} badge to send.`,
					ephemeral: true,
				});
			}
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