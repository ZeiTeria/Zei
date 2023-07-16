const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const { searchFunction } = require('../../Handlers/commands');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('sf')
		.setDescription('Search Specific Function.')
		.addStringOption(option =>
			option
				.setName('name')
				.setDescription('Function Name')
				.setRequired(true)
				.setAutocomplete(true),
		),

	example: '/sf changeConfig',

	usage: ['/sf [name]'],

	isDeveloper: true,

	async autocomplete(interaction) {
		const focusedOption = interaction.options.getFocused(true);
		let choices;

		if (focusedOption.name === 'name') {
			choices = [
				'changeConfig',
				'channelType',
				'deleteCommands',
				'deployCommands',
				'makeRequest',
				'runEvent',
				'searchFunction',
				'status',
			];
		}

		const filtered = choices.filter(choice => choice.startsWith(focusedOption.value));
		await interaction.respond(
			filtered.map(choice => ({ name: choice, value: choice })),
		);
	},

	async execute(interaction) {
		const functionName = interaction.options.getString('name');

		const filesUsingFunction = searchFunction(functionName);

		const embed = new EmbedBuilder()
			.setTitle('Functions')
			.setDescription(`Display a list of commands that use ${functionName}.`)
			.setColor(interaction.client.color.yellow)
			.setTimestamp();


		const fields = [];
		for (const file of filesUsingFunction) {
			if (file === 'Commands\\Developer\\function.js') continue;
			fields.push(`${file}`);
		}

		embed.addFields({ name: 'Location:', value: fields.map(field => `• ${field}`).join('\n') });

		await interaction.reply({
			embeds: [embed],
			ephemeral: true,
		});
	},
};