const { ShardingManager } = require('discord.js');
require('dotenv').config();
require('colors');

require('../mongo');

const manager = new ShardingManager('./App/app.js', {
	execArgv: ['--trace-warnings'],
	shardArgs: ['--ansi', '--color'],
	token: process.env.TOKEN,
	totalShards: 'auto',
});

manager.on('shardCreate', shard => {
	console.log('[ON]'.green + ` Launched shard ${shard.id}`);
});

manager.on('shardError', (error, shardID) => {
	console.error('[ERROR]'.red + ` In shard ${shardID}:`, error);
});

manager.spawn()
	.catch(error => {
		console.error('[ERROR]'.red + ' While spawning shards:', error);
	});