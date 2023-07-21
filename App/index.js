const { EmbedBuilder, ShardingManager, WebhookClient, codeBlock } = require('discord.js');
const { color } = require('../config.json');
require('dotenv').config();
require('./server');

const manager = new ShardingManager('./App/app.js', {
	execArgv: ['--no-warnings'],
	shardArgs: ['--ansi', '--color'],
	token: process.env.TOKEN,
	totalShards: 1,
	respawn: true,
});

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

const now = new Date();
const formattedTimestamp = now.toLocaleString('en-US', {
	timeZone: 'UTC',
});

botLogChannel.send({
	username: 'Zei',
	content: `\`\`\`Time: ${formattedTimestamp}\`\`\``,
});

manager.on('shardCreate', shard => {
	console.log('[ON]'.green + ` Launching shard ${shard.id + 1}`);

	const embed = new EmbedBuilder()
		.setTitle('🆙・Launching Shard')
		.setDescription('A shard has just been launched')
		.addFields({ name: '🆔┆ID', value: `${shard.id + 1}/${manager.totalShards}`, inline: true })
		.addFields({ name: '📃┆State', value: 'Starting up...', inline: true })
		.setColor(color.green);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});

	shard.on('death', (process) => {
		const embedD = new EmbedBuilder()
			.setTitle(`🚨・Closing Shard ${shard.id + 1}/${manager.totalShards} Unexpectedly`)
			.addFields({ name: 'PID', value: `\`${process.pid}\`` })
			.addFields({ name: 'Exit code', value: `\`${process.exitCode}\`` })
			.setColor(color.red);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embedD],
		});

		if (process.exitCode === null) {
			const embedN = new EmbedBuilder()
				.setTitle(`🚨・Shard ${shard.id + 1}/${manager.totalShards} Exited With NULL Error Code!`)
				.addFields({ name: 'PID', value: `\`${process.pid}\`` })
				.addFields({ name: 'Exit code', value: `\`${process.exitCode}\`` })
				.setColor(color.red);

			botLogChannel.send({
				username: 'Zei',
				embeds: [embedN],
			});
		}
	});

	shard.on('shardDisconnect', () => {
		const embedDC = new EmbedBuilder()
			.setTitle(`🚨・Shard ${shard.id + 1}/${manager.totalShards} Disconnected`)
			.setDescription('Dumping socket close event...')
			.setColor(color.red);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embedDC],
		});
	});

	shard.on('shardReconnecting', () => {
		const embedR = new EmbedBuilder()
			.setTitle(`🚨・Reconnecting Shard ${shard.id + 1}/${manager.totalShards}`)
			.setColor(color.blue);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embedR],
		});
	});
});

manager.spawn()
	.catch(error => {
		console.error('[ERROR]'.red + ' While spawning shards:', error);

		const embed = new EmbedBuilder()
			.setTitle('🚨・Shard Can`t Spawn')
			.addFields({
				name: 'Error',
				value: codeBlock(error),
			})
			.setColor(color.red);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embed],
		});
	});