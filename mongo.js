const mongoose = require('mongoose');
require('dotenv').config();
require('colors');

const processType = process.env.PROCESS;

const url = `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`;

const option = {
	dbName: 'database',
	useNewUrlParser: true,
	useUnifiedTopology: true,
	keepAlive: true,
	family: 4,
};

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