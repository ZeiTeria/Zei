/* eslint-disable no-unused-vars */
const cluster = require('cluster');
const os = require('os');
const mongoose = require('mongoose');
require('dotenv').config();
require('colors');

const option = {
	keepAlive: true,
	dbName: 'database',
	useNewUrlParser: true,
	useUnifiedTopology: true,
	family: 4,
};
const url = `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`;

const numCPUs = 0 || os.cpus().length;


if (cluster.isMaster) {
	// console.log('[ON]'.green + ` Master process ${process.pid}`);
	// for (let i = 0; i < numCPUs; i++) {
	// 	cluster.fork();
	// }

	if (process.argv.includes('app')) {
		cluster.fork({ PROCESS: 'app' });
	}

	if (process.argv.includes('web')) {
		cluster.fork({ PROCESS: 'web' });
	}

	cluster.on('exit', (worker, code, signal) => {
		console.log('[OFF]'.red + ` Worker process ${worker.process.pid}`);
		if (worker.process.env.PROCESS === 'app') {
			cluster.fork({ PROCESS: 'app' });
		}
		else if (worker.process.env.PROCESS === 'web') {
			cluster.fork({ PROCESS: 'web' });
		}
	});
}
else {
	const processType = process.env.PROCESS;

	mongoose.connect(url, option)
		.then(() => {
			console.log('[ON]'.green + ` MongoDB for ${processType} connected.`);
		})
		.catch((error) => {
			console.error('[ERROR]'.red + ` MongoDB for ${processType} failed to connect: `, error);
		});

	mongoose.connection.on('disconnected', () => {
		console.log('[DC]'.red + ' MongoDB');

		mongoose.connect(url, option)
			.then(() => {
				console.log('[SUCCESS]'.green + ` MongoDB for ${processType} reconnected`);
			})
			.catch((error) => {
				console.error('[ERROR]'.red + ` MongoDB for ${processType} failed to reconnect: `, error);
			});
	});

	if (processType === 'app') {
		require('./App/index');
	}

	if (processType === 'web') {
		require('./Web/index');
	}
}