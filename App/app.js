// Normal
const { Client, Collection, GatewayIntentBits, Partials } = require('discord.js');
const logs = require('discord-logs');
require('../mongo');
require('dotenv').config();

// Music
const { DisTube } = require('distube');
const { SpotifyPlugin } = require('@distube/spotify');
const { SoundCloudPlugin } = require('@distube/soundcloud');
const { YtDlpPlugin } = require('@distube/yt-dlp');

// Config
const { color, emoji, promptChannelId } = require('../config.json');

const { deployCommands, deployPrefixCommands } = require('./Handlers/commands');
const { changeConfig } = require('./Handlers/config');
const { handleLogs } = require('./Handlers/logs');
const { loadEvents, saveGuilds } = require('./Handlers/events');
const { loadCommands } = require('./Handlers/commands');
const { distubeEvents } = require('./Handlers/music');

// Client
const client = new Client({
	intents: [Object.keys(GatewayIntentBits)],
	partials: [Object.keys(Partials)],
});
client.distube = new DisTube(client, {
	emitNewSongOnly: true,
	emitAddSongWhenCreatingQueue: false,
	emitAddListWhenCreatingQueue: false,
	leaveOnStop: false,
	plugins: [
		new SpotifyPlugin({
			emitEventsAfterFetching: true,
		}),
		new SoundCloudPlugin(),
		new YtDlpPlugin(),
	],
	searchSongs: 1,
});
client.commands = new Collection();
client.prefixCommands = new Collection();
client.cooldowns = new Collection();
client.emotes = emoji;
client.color = color;
distubeEvents(client);
logs(client, {
});

// CMD
process.openStdin().addListener('data', res => {
	const text = res.toString().trim();
	if (text !== '') {
		const splitInput = text.split(/ +/g);
		client.channels.cache.get(promptChannelId).send(splitInput.join(' '));
	}
});

// Node Anti Crash
process.on('unhandledRejection', (reason, promise) => {
	console.log('[WARNING]'.red, `Unhandled Rejection: ${promise}`, `Reason: ${reason}`);
});

process.on('uncaughtException', (error) => {
	console.log('[WARNING]'.red + 'Uncaught Exception:', error);
});

process.on('uncaughtExceptionMonitor', (error, origin) => {
	console.log('[WARNING]'.red + 'Uncaught Exception Monitor:', error, origin);
});

// Login
client.login(process.env.TOKEN)
	.then(() => {
		handleLogs(client);
		loadEvents(client);
		loadCommands(client);
		saveGuilds(client);
		deployCommands();
		deployPrefixCommands(client);
		changeConfig('promptChannelId', '1108324004604944395');
	})
	.catch(error => {
		console.error('[ERROR]'.red + ' Error occurred while logging:', error);
	});