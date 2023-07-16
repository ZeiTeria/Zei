const { Events } = require('discord.js');
const { Configuration, OpenAIApi } = require('openai');
require('dotenv').config();

const { openAIChannelId, prefix } = require('../../config.json');

module.exports = {
	name: Events.MessageCreate,

	async execute(message) {
		if (message.author.bot) return;

		const { client } = message;

		// Open Ai
		if (message.channel.id === openAIChannelId) {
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
						console.log(`OPENAI ERR: ${error}`);
					});
				message.reply(result.data.choices[0].message);
			}
			catch (error) {
				console.log(`ERR: ${error}`);
			}
		}

		// Prefix
		if (message.content.indexOf(prefix) === 0) {
			const args = message.content.slice(prefix.length).trim().split(/ +/g);
			const command = args.shift().toLowerCase();

			const cmd = client.prefixCommands.get(command);

			if (!cmd) return;

			cmd.run(client, message, args);
		}

	},
};