const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/discordauth', {
	useNewUrlParser: true,
	useUnifiedTopology: true,
	family: 4,
})
	.then(() => {
		console.log('Connected to MongoDB');
	})
	.catch((error) => {
		console.error('Failed to connect to MongoDB:', error);
	});

mongoose.connection.on('disconnected', () => {
	console.log('MongoDB disconnected');

	mongoose.connect('mongodb://localhost:27017/discordauth', {
		useNewUrlParser: true,
		useUnifiedTopology: true,
		family: 4,
	})
		.then(() => {
			console.log('Reconnected to MongoDB');
		})
		.catch((error) => {
			console.error('Failed to reconnect to MongoDB:', error);
		});
});
