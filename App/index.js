const { EmbedBuilder, ShardingManager, WebhookClient } = require('discord.js');
const { color } = require('../config.json');
require('dotenv').config();

const manager = new ShardingManager('./App/app.js', {
	execArgv: ['--trace-warnings'],
	shardArgs: ['--ansi', '--color'],
	token: process.env.TOKEN,
	totalShards: 'auto',
	respawn: true,
});

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

manager.on('shardCreate', shard => {
	console.log('[ON]'.green + ` Launched shard ${shard.id + 1}`);
	const embed = new EmbedBuilder()
		.setTitle('🆙・Launching shard')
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
			.setTitle(`🚨・Closing shard ${shard.id + 1}/${manager.totalShards} unexpectedly`)
			.addFields({ name: 'PID', value: `\`${process.pid}\`` })
			.addFields({ name: 'Exit code', value: `\`${process.exitCode}\`` })
			.setColor(color.red);
		botLogChannel.send({
			username: 'Zei',
			embeds: [embedD],
		});

		if (process.exitCode === null) {
			const embedN = new EmbedBuilder()
				.setTitle(`🚨・Shard ${shard.id + 1}/${manager.totalShards} exited with NULL error code!`)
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
			.setTitle(`🚨・Shard ${shard.id + 1}/${manager.totalShards} disconnected`)
			.setDescription('Dumping socket close event...')
			.setColor(color.red);
		botLogChannel.send({
			username: 'Zei',
			embeds: [embedDC],
		});
	});

	shard.on('shardReconnecting', () => {
		const embedR = new EmbedBuilder()
			.setTitle(`🚨・Reconnecting shard ${shard.id + 1}/${manager.totalShards}`)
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
	});