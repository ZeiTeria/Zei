const { SlashCommandBuilder } = require('discord.js');
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('sl')
		// Server Leave
		.setDescription('Leave a server')
		.addStringOption(option =>
			option
				.setName('id')
				.setDescription('Guild ID'),
		),

	usage: ['/restart'],

	isDeveloper: true,

	async execute(interaction) {
		const id = interaction.options.getString('id');

		const guild = interaction.client.guilds.cache.get(id);

		if (!guild) {
			return interaction.reply({
				content: `${interaction.client.emotes.error} | Guild not found!`,
				ephemeral: true,
			});
		}

		guild.leave()
			.then(() => {
				return interaction.reply({
					content: `${interaction.client.emotes.success} | Done! Left ${guild.name}`,
					ephemeral: true,
				});
			})
			.catch((error) => {
				console.error('[ERROR]'.red + ` In ${__filename}`, error);
				return interaction.reply({
					content: `${interaction.client.emotes.error} | An error occurred while leaving the server.`,
					ephemeral: true,
				});
			});
	},
};