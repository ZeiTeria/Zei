const { ActivityType, Events } = require('discord.js');
const mongoose = require('mongoose');
const { botLog } = require('../../config.json');
const { version } = require('../../package.json');
require('colors');

module.exports = {
	name: Events.ClientReady,

	once: true,

	async execute(client) {
		// Connect Monggose
		await mongoose.connect(`mongodb+srv://ZTeria:${process.env.MONGO}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority` || '', {
			keepAlive: true,
			dbName: 'database',
			useNewUrlParser: true,
			useUnifiedTopology: true,
		});

		if (mongoose.connect) {
			console.log('[SUCCESS]'.green + ' MongoDB connected.');
		}

		const activities = [
			'Developer: ZTeria',
			'Beta Test Bot',
		];
		let i = 0;

		setInterval(() => client.user.setPresence({
			activities: [{
				name: activities[i++ % activities.length],
				type: ActivityType.Watching,
			}],
		}), 15000);

		// Send Ready To BotLog
		console.log('[ONLINE]'.green + ` ${client.user.tag} is online in ${client.guilds.cache.size} servers! `);
		client.channels.cache.get(botLog).send(`${client.user.username} **${version}** is online`);
	},
};