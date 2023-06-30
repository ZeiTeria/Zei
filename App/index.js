const { ShardingManager } = require('discord.js');
require('dotenv').config();
require('colors');

const manager = new ShardingManager('./app.js', {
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
	.then(shards => {
		shards.forEach(shard => {
			shard.on('message', message => {
				console.log(`Shard[${shard.id}] : ${message._eval} : ${message._result}`);
			});
		});
	})
	.catch(error => {
		console.error('[ERROR]'.red + ' While spawning shards:', error);
	});