const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');
const developerUserSchema = require('../../Databases/Models/developerUser');
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('developer')
		.setDescription('Set up channel for the free epic games notification.')
		.addSubcommand(subcommand =>
			subcommand
				.setName('add')
				.setDescription('Save a user to database.')
				.addUserOption(option =>
					option
						.setName('user')
						.setDescription('User to be added to the database.')
						.setRequired(true),
				)
				.addStringOption(option =>
					option
						.setName('badge')
						.setDescription('Badge to be given to the user.')
						.addChoices(
							{ name: 'Developer', value: 'Developer' },
							{ name: 'Reviewer', value: 'Reviewer' },
							{ name: 'Admin', value: 'Admin' },
						),
				),
		)
		.addSubcommand(subcommand =>
			subcommand
				.setName('remove')
				.setDescription('Remove a user from database.')
				.addUserOption(option =>
					option
						.setName('user')
						.setDescription('User to be removed from the database.')
						.setRequired(true),
				),
		)
		.setDMPermission(false),

	example: '/developer add @ZTeria Developer',

	usage: ['/developer add [user] (badge)', '/developer remove [user]'],

	isDeveloper: true,

	async execute(interaction) {
		const { client, options } = interaction;

		const subCommand = options.getSubcommand();
		const user = options.getUser('user').id;
		const badge = options.getString('badge') || 'Developer';
		const embed = new EmbedBuilder().setTimestamp();

		const data = await developerUserSchema.findOne({ ID: user });
		switch (subCommand) {
			case 'add':
				try {
					if (!data) {
						await developerUserSchema.create({
							ID: user,
							Badge: badge,
						});

						embed
							.setDescription('Data was successfully sent to the database.')
							.setColor(client.color.green);
					}
					else {
						await developerUserSchema.findOneAndUpdate(
							{ ID: user },
							{
								ID: user,
								Badge: badge,
							},
						);

						embed
							.setDescription('Old data was successfully replaced with the new data.')
							.setColor(client.color.green);
					}

					await interaction.reply({
						embeds: [embed],
						ephemeral: true,
					});
				}
				catch (error) {
					console.error('[ERROR]'.red + ` In ${__filename}`, error);
					await interaction.reply({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}
				break;
			case 'remove':
				try {
					if (!data) {
						return interaction.reply({
							content: `${interaction.client.emotes.error} | There is no ${user} in the database.`,
							ephemeral: true,
						});
					}
					else {
						await developerUserSchema.findOneAndDelete({ ID : user });

						embed
							.setDescription('Data successfully removed.')
							.setColor(client.color.green);

						return await interaction.reply({
							embeds: [embed],
							ephemeral: true,
						});
					}
				}
				catch (error) {
					console.error('[ERROR]'.red + ` In ${__filename}`, error);
					await interaction.reply({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}
				break;
		}
	},
};