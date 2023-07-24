const { ChannelType, SlashCommandBuilder } = require('discord.js');
const configSchema = require('../../Databases/Models/config');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('cid')
		// Channel ID
		.setDescription('Set Channel Id.')
		.addChannelOption(option =>
			option
				.setName('channel')
				.setDescription('Change Channel Id To Selected Channel')
				.addChannelTypes(ChannelType.GuildText)
				.setRequired(true),
		)
		.setDMPermission(false),

	example: '/cid Rules',

	usage: ['/cid [channel]'],

	isDeveloper: true,

	async execute(interaction) {
		const channel = interaction.options.getChannel('channel')?.id;

		await configSchema.findOneAndUpdate(
			{ ID: 1 },
			{ PromptChannelID: channel },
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