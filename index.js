// Databasse
require('dotenv').config();
require('colors');
const mongoose = require('mongoose');

// Connect Monggose]
const option = {
	keepAlive: true,
	dbName: 'database',
	useNewUrlParser: true,
	useUnifiedTopology: true,
	family: 4,
};
const url = `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`;

// const connection = mongoose.createConnection(url, option);

// connection.on('connected', () => {
// 	console.log('[ON]'.green + ' MongoDB connected.');
// });

// connection.on('error', (error) => {
// 	console.error('[ERROR]'.red + ' MongoDB failed to connect:', error);
// });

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
else if (process.argv.includes('app')) {
	require('./App/index');
}
else {
	require('./App/index');
	require('./Web/index');
}