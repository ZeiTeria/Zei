const mongoose = require('mongoose');
require('dotenv').config();
require('colors');

const url = `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`;

const option = {
	dbName: 'database',
	useNewUrlParser: true,
	useUnifiedTopology: true,
	family: 4,
};

mongoose.connect(url, option)
	.then(() => {
		console.log('[ON]'.green + ' MongoDB connected.');
	})
	.catch((error) => {
		console.error('[ERROR]'.red + ' MongoDB failed to connect: ', error);
	});

mongoose.connection.on('disconnected', () => {
	console.log('[DC]'.red + ' MongoDB');

	mongoose.connect(url, option)
		.then(() => {
			console.log('[SUCCESS]'.green + ' MongoDB reconnected');
		})
		.catch((error) => {
			console.error('[ERROR]'.red + ' MongoDB failed to reconnect: ', error);
		});
});