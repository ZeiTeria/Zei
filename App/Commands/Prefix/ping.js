/* eslint-disable no-unused-vars */
exports.run = (client, message, args) => {
	message.channel.send(`My ping is ${client.ws.ping}ms`)
		.catch(console.error);
};

exports.name = 'ping';