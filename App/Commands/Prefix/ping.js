/* eslint-disable no-unused-vars */
module.exports = {
	name: 'ping',

	description: '-',

	run:
		async (client, message, args) => {
			message.reply({
				content: `My ping is ${client.ws.ping}ms`,
			});
		},
};