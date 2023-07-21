const { PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();
require('colors');

module.exports = {
	aliases: [],
	category: 'Moderation',
	cooldown: 10,

	data: new SlashCommandBuilder()
		.setName('automod')
		.setDescription('Setup the automod system')
		.addSubcommand(command =>
			command
				.setName('flagged-words')
				.setDescription('Block profanity, sexual content, and slurs.'),
		)
		.addSubcommand(command =>
			command
				.setName('spam-messages')
				.setDescription('Block messages suspected of spam.'),
		)
		.addSubcommand(command =>
			command
				.setName('mention-spam')
				.setDescription('Block messages containing a certain amount of mentions.')
				.addIntegerOption(option =>
					option
						.setName('number')
						.setDescription('The number of mentions required to block a message')
						.setRequired(true),
				),
		)
		.addSubcommand(command =>
			command
				.setName('keyword')
				.setDescription('Block a given keyword in the server.')
				.addStringOption(option =>
					option
						.setName('word')
						.setDescription('The word you want to block')
						.setRequired(true),
				),
		)
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
		.setDMPermission(false),

	example: '/automod 10 Done',

	usage: ['/automod [amount] [word]'],

	async execute(interaction) {
		const sub = interaction.options.getSubcommand();
		let rule;
		let word;
		let number;

		switch (sub) {
			case 'flagged-words':
				await interaction.deferReply();

				rule = await interaction.guild.autoModerationRules.create({
					name: 'Block profanity, sexual content, and slurs by Zei.',
					creatorId: process.env.CLIENT,
					enabled: true,
					eventType: 1,
					triggerType: 4,
					triggerMetadata: {
						presets: [1, 2, 3],
					},
					actions: [
						{
							type: 1,
							metadata: {
								channel: interaction.channel,
								durationSeconds: 10,
								customMessage: 'This message was prevented by Zei auto moderation.',
							},
						},
					],
				})
					.catch(async error => {
						setTimeout(async () => {
							console.error('[ERROR]'.red + ` In ${__filename}`, error);
							await interaction.deleteReply();
							await interaction.followUp({
								content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
								ephemeral: true,
							});
						}, 2000);
					});

				setTimeout(async () => {
					if (!rule) return;

					await interaction.editReply({
						content: `${interaction.client.emotes.success} | Done! All swears will be stopped by Zei.`,
						ephemeral: false,
					});
				}, 2000);
				break;

			case 'keyword':
				await interaction.deferReply();

				word = interaction.options.getString('word');

				rule = await interaction.guild.autoModerationRules.create({
					name: `Prevent the word ${word} from being used by Zei.`,
					creatorId: process.env.CLIENT,
					enabled: true,
					eventType: 1,
					triggerType: 1,
					triggerMetadata: {
						keywordFilter: [`${word}`],
					},
					actions: [
						{
							type: 1,
							metadata: {
								channel: interaction.channel,
								durationSeconds: 10,
								customMessage: 'This message was prevented by Zei auto moderation.',
							},
						},
					],
				})
					.catch(async error => {
						setTimeout(async () => {
							console.error('[ERROR]'.red + ` In ${__filename}`, error);
							await interaction.deleteReply();
							await interaction.followUp({
								content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
								ephemeral: true,
							});
						}, 2000);
					});

				setTimeout(async () => {
					if (!rule) return;

					await interaction.editReply({
						content: `${interaction.client.emotes.success} | Done! All messages containing the word \`${word}\` will be deleted.`,
						ephemeral: false,
					});
				}, 2000);
				break;

			case 'spam-messages':
				await interaction.deferReply();

				rule = await interaction.guild.autoModerationRules.create({
					name: 'Prevent spam messages by Zei.',
					creatorId: process.env.CLIENT,
					enabled: true,
					eventType: 1,
					triggerType: 3,
					triggerMetadata: {},
					actions: [
						{
							type: 1,
							metadata: {
								channel: interaction.channel,
								durationSeconds: 10,
								customMessage: 'This message was prevented by Zei auto moderation.',
							},
						},
					],
				})
					.catch(async error => {
						setTimeout(async () => {
							console.error('[ERROR]'.red + ` In ${__filename}`, error);
							await interaction.deleteReply();
							await interaction.followUp({
								content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
								ephemeral: true,
							});
						}, 2000);
					});

				setTimeout(async () => {
					if (!rule) return;

					await interaction.editReply({
						content: `${interaction.client.emotes.success} | Done! All messages suspected of spam will be deleted.`,
						ephemeral: false,
					});
				}, 2000);
				break;

			case 'mention-spam':
				await interaction.deferReply();

				number = interaction.options.getInteger('number');

				rule = await interaction.guild.autoModerationRules.create({
					name: 'Prevent spam messages by Zei.',
					creatorId: process.env.CLIENT,
					enabled: true,
					eventType: 1,
					triggerType: 5,
					triggerMetadata: {
						mentionTotalLimit: number,
					},
					actions: [
						{
							type: 1,
							metadata: {
								channel: interaction.channel,
								durationSeconds: 10,
								customMessage: 'This message was prevented by Zei auto moderation.',
							},
						},
					],
				})
					.catch(async error => {
						setTimeout(async () => {
							console.error('[ERROR]'.red + ` In ${__filename}`, error);
							await interaction.deleteReply();
							await interaction.followUp({
								content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
								ephemeral: true,
							});
						}, 2000);
					});

				setTimeout(async () => {
					if (!rule) return;

					await interaction.editReply({
						content: `${interaction.client.emotes.success} | Done! All messages suspected of mention spam will be deleted .`,
						ephemeral: false,
					});
				}, 2000);
				break;
		}
	},
};
