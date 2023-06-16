// App
require('./App/index');

// Web
require('./Web/index');

// Databasse
const mongoose = require('mongoose');

// Connect Monggose
await mongoose.connect(`mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority` || '', {
	keepAlive: true,
	dbName: 'database',
	useNewUrlParser: true,
	useUnifiedTopology: true,
	family: 4,
})
	.then(() => {
		console.log('[SUCCESS]'.green + ' MongoDB connected.');
	})
	.catch((error) => {
		console.error('[ERROR]'.red + ' MongoDB failed to connect:', error);
	});

mongoose.connection.on('disconnected', () => {
	console.log('[DC]'.red + ' MongoDB');

	mongoose.connect(`mongodb+srv://${process.env.USERNAME}:${process.env.MONGO}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority` || '', {
		keepAlive: true,
		dbName: 'database',
		useNewUrlParser: true,
		useUnifiedTopology: true,
		family: 4,
	})
		.then(() => {
			console.log('[SUCCESS]'.green + ' MongoDB reconnected');
		})
		.catch((error) => {
			console.error('[ERROR]'.red + ' MongoDB failded to reconnect:', error);
		});
});