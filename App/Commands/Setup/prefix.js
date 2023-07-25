const { PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
const prefixSchema = require('../../Databases/Models/prefix');

module.exports = {
	aliases: [],

	category: 'Setup',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('prefix')
		.setDescription('Set Bot Prefix.')
		.addStringOption(option =>
			option
				.setName('prefix')
				.setDescription('Change prefix to')
				.setMaxLength(1)
				.setMinLength(1)
				.setRequired(true),
		)
		.setDMPermission(false)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

	example: '/preifx !',

	usage: ['/prefix [prefix]'],

	async execute(interaction) {
		const prefix = interaction.options.getString('prefix');

		await prefixSchema.findOneAndUpdate(
			{ Guild: interaction.guildId },
			{ Prefix: `${prefix}` },
			{
				new: true,
				upsert: true,
			},
		);

		await interaction.reply({
			content: `${interaction.client.emotes.success} | Done!`,
			ephemeral: true,
		});
	},
};