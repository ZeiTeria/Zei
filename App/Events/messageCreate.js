const { EmbedBuilder, Events, WebhookClient, codeBlock } = require('discord.js');
const { Configuration, OpenAIApi } = require('openai');
require('dotenv').config();


const { color } = require('../../config.json');
const developerUserSchema = require('../Databases/Models/developerUser');
const openAISchema = require('../Databases/Models/openAIs');
const prefixSchema = require('../Databases/Models/prefix');

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

module.exports = {
	name: Events.MessageCreate,

	async execute(message) {
		if (message.author.bot) return;

		const { client, guildId } = message;

		const openAI = await openAISchema.findOne({ Guild: guildId });
		let channelId;
		if (openAI) channelId = openAI.Channel;

		// Open Ai
		if (message.channel.id === channelId || message.channel.id === '1129719769990447185') {
			const configuration = new Configuration({
				apiKey: process.env.AI,
			});

			const openai = new OpenAIApi(configuration);
			const conversationLog = [
				{ role: 'system', content: 'You are a friendly chatbot.' },
			];

			try {
				await message.channel.sendTyping();
				const prevMessages = await message.channel.messages.fetch({ limit: 15 });
				prevMessages.reverse();

				prevMessages.forEach((msg) => {
					if (msg.author.id !== client.user.id && message.author.bot) return;
					if (msg.author.id == client.user.id) {
						conversationLog.push({
							role: 'assistant',
							content: msg.content,
							name: msg.author.username
								.replace(/\s+/g, '_')
								.replace(/[^\w\s]/gi, ''),
						});
					}

					if (msg.author.id == message.author.id) {
						conversationLog.push({
							role: 'user',
							content: msg.content,
							name: message.author.username
								.replace(/\s+/g, '_')
								.replace(/[^\w\s]/gi, ''),
						});
					}
				});

				const result = await openai
					.createChatCompletion({
						model: 'gpt-3.5-turbo',
						messages: conversationLog,
					})
					.catch((error) => {
						console.error('[ERROR]'.red + ` In ${__filename}, Open AI`, error);

						const embed = new EmbedBuilder()
							.setTitle('🚨・Open AI')
							.addFields(
								{
									name: 'Error',
									value: codeBlock(error),
								},
							)
							.setColor(color.red);

						botLogChannel.send({
							username: `${client.user.username}`,
							embeds: [embed],
						});
					});
				message.reply(result.data.choices[0].message);
			}
			catch (error) {
				console.error('[ERROR]'.red + ` In ${__filename}, Open AI`, error);
			}
		}

		// Prefix
		const data = await prefixSchema.findOne({ Guild: guildId });
		let prefix;

		if (!data) {
			await prefixSchema.create({ Guild: guildId });
		}
		else {
			prefix = data.Prefix;
		}

		if (message.content.indexOf(prefix) === 0) {
			const args = message.content.slice(prefix.length).trim().split(/ +/g);
			const command = args.shift().toLowerCase();

			const cmd = client.prefixCommands.get(command);

			if (!cmd) return;

			if (cmd.isDeveloper) {
				const userDoc = await developerUserSchema.find();
				const userArray = userDoc.map(user => user.ID);

				if (!userArray.includes(`${message.author.id}`)) return;
			}

			cmd.run(client, message, args);
		}

	},
};