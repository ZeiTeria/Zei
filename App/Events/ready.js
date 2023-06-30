const { ActivityType, Events } = require('discord.js');
require('dotenv').config();
require('colors');

const botLog = process.env.LOG;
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

		// Send Ready To BotLog
		client.channels.cache.get(botLog).send(`${client.user.username} **${version}** is online`);
	},
};