/* eslint-disable no-unused-vars */
const cluster = require('cluster');
const numCPUs = 1 || require('os').cpus().length;
require('dotenv').config();
require('colors');

if (cluster.isMaster) {
	// Master process
	console.log('[ON]'.green + ` Master process ${process.pid}`);

	// Fork worker processes
	for (let i = 0; i < numCPUs; i++) {
		cluster.fork();
	}

	cluster.on('exit', (worker, code, signal) => {
		console.log('[OFF]'.red + ` Worker process ${worker.process.pid}`);
		cluster.fork();
	});
}
else {
	// Databasse
	const mongoose = require('mongoose');

	// Connect Monggose
	const option = {
		keepAlive: true,
		dbName: 'database',
		useNewUrlParser: true,
		useUnifiedTopology: true,
		family: 4,
	};
	const url = `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`;

	mongoose.connect(url, option)
		.then(() => {
			console.log('[ON]'.green + ' MongoDB connected.');
		})
		.catch((error) => {
			console.error('[ERROR]'.red + ' MongoDB failed to connect:', error);
		});

	mongoose.connection.on('disconnected', () => {
		console.log('[DC]'.red + ' MongoDB');

		mongoose.connect(url, option)
			.then(() => {
				console.log('[SUCCESS]'.green + ' MongoDB reconnected');
			})
			.catch((error) => {
				console.error('[ERROR]'.red + ' MongoDB failded to reconnect:', error);
			});
	});

	if (process.argv.includes('web')) {
		require('./Web/index');
	}

	if (process.argv.includes('app')) {
		require('./App/index');
	}
}
