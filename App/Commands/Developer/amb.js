const { PermissionFlagsBits, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();
require('colors');

module.exports = {
	aliases: [],

	category: 'Developer',

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('amb')
		// AutoModerationBadge
		.setDescription('Setup the automod system')
		.setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
		.setDMPermission(false),

	usage: ['/amb'],

	isDeveloper: true,

	async execute(interaction) {
		let rule;
		const word = 'test';
		const word2 = 'help';
		const word3 = 'you';
		const number = 3;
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
					console.error('[ERROR]'.red + `  In ${__filename}`, error);
					await interaction.followUp({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}, 2000);
			});

		setTimeout(async () => {
			if (!rule) return;

			await interaction.followUp({
				content: `${interaction.client.emotes.success} | Done! All swears will be stopped by Zei.`,
				ephemeral: false,
			});
		}, 2000);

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
					console.error('[ERROR]'.red + `  In ${__filename}`, error);
					await interaction.followUp({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}, 2000);
			});

		setTimeout(async () => {
			if (!rule) return;

			await interaction.followUp({
				content: `${interaction.client.emotes.success} | Done! All messages containing the word \`${word}\` will be deleted.`,
				ephemeral: false,
			});
		}, 2000);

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
					console.error('[ERROR]'.red + `  In ${__filename}`, error);
					await interaction.followUp({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}, 2000);
			});

		setTimeout(async () => {
			if (!rule) return;

			await interaction.followUp({
				content: `${interaction.client.emotes.success} | Done! All messages suspected of spam will be deleted.`,
				ephemeral: false,
			});
		}, 2000);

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
					console.error('[ERROR]'.red + `  In ${__filename}`, error);
					await interaction.followUp({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}, 2000);
			});

		setTimeout(async () => {
			if (!rule) return;

			await interaction.followUp({
				content: `${interaction.client.emotes.success} | Done! All messages suspected of mention spam will be deleted .`,
				ephemeral: false,
			});
		}, 2000);

		rule = await interaction.guild.autoModerationRules.create({
			name: `Prevent the word ${word2} from being used by Zei.`,
			creatorId: process.env.CLIENT,
			enabled: true,
			eventType: 1,
			triggerType: 1,
			triggerMetadata: {
				keywordFilter: [`${word2}`],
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
					await interaction.followUp({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}, 2000);
			});

		setTimeout(async () => {
			if (!rule) return;

			await interaction.followUp({
				content: `${interaction.client.emotes.success} | Done! All messages containing the word \`${word2}\` will be deleted.`,
				ephemeral: false,
			});
		}, 2000);

		rule = await interaction.guild.autoModerationRules.create({
			name: `Prevent the word ${word3} from being used by Zei.`,
			creatorId: process.env.CLIENT,
			enabled: true,
			eventType: 1,
			triggerType: 1,
			triggerMetadata: {
				keywordFilter: [`${word3}`],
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
					console.error('[ERROR]'.red + `  In ${__filename}`, error);
					await interaction.followUp({
						content: `${interaction.client.emotes.error} | An unexpected error occurred. Please try again later.`,
						ephemeral: true,
					});
				}, 2000);
			});

		setTimeout(async () => {
			if (!rule) return;

			await interaction.followUp({
				content: `${interaction.client.emotes.success} | Done! All messages containing the word \`${word3}\` will be deleted.`,
				ephemeral: false,
			});
		}, 2000);
	},
};
