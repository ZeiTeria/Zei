/* eslint-disable no-unused-vars */
const cluster = require('cluster');
const os = require('os');
require('dotenv').config();
require('colors');

const numCPUs = os.cpus().length;

if (cluster.isMaster) {
	console.log('[ON]'.green + ` Master process ${process.pid}`);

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

	if (processType === 'app') {
		require('./App/index');
	}

	if (processType === 'web') {
		require('./Web/index');
	}
}