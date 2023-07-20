const { ActivityType, EmbedBuilder, Events, WebhookClient } = require('discord.js');
require('dotenv').config();
require('colors');

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});
const { version } = require('../../package.json');


module.exports = {
	name: Events.ClientReady,

	once: true,

	async execute(client) {
		const activities = [
			`${client.guilds.cache.size} servers!`,
			'Zei Family',
		];
		let i = 0;

		setInterval(() => client.user.setPresence({
			// online idle dnd invisible
			status: 'online',
			activities: [{
				name: activities[i++ % activities.length],
				type: ActivityType.Watching,
			}],
		}), 15000);

		console.log('[ON]'.green + ` ${client.user.tag} is online in ${client.guilds.cache.size} servers! `);

		let totalMembers = 0;

		client.guilds.cache.forEach(guild => {
			totalMembers += guild.memberCount;
		});


		const embed = new EmbedBuilder()
			.setTitle(`🆙・Launching ${client.user.username}`)
			.setDescription(`**${version}** is online`)
			.addFields({ name: '📃┆State', value: 'Starting up...', inline: true })
			.addFields({ name: '🟢┆Server', value: `\`\`\`${client.guilds.cache.size}\`\`\``, inline: true })
			.addFields({ name: '👤┆User', value: `\`\`\`${totalMembers}\`\`\``, inline: true })
			.setColor(client.color.green);

		// Send Ready To BotLog
		botLogChannel.send({
			username: `${client.user.username}`,
			embeds: [embed],
		});
	},
};