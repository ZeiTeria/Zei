const { EmbedBuilder, Events, WebhookClient } = require('discord.js');
const { client } = require('../app');
require('colors');
require('dotenv').config();

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});


module.exports = {
	name: Events.ShardError,

	async execute(error, shardId) {
		console.error('[ERROR]'.red + ` In shard ${shardId}:`, error);
		const embed = new EmbedBuilder()
			.setTitle(`🚨・${shardId} Websocket Connection Encountered An Error`)
			.addFields([
				{
					name: 'Error',
					value: `\`\`\`${error}\`\`\``,
				},
				{
					name: 'Stack error',
					value: `\`\`\`${error.stack}\`\`\``,
				},
			])
			.setColor(client.color.red);
		botLogChannel.send({
			username: `${client.user.username}`,
			embeds: [embed],
		});
	},
};