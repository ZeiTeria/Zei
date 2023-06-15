const fs = require('fs');
const path = require('path');
require('colors');

function loadEvents(client) {
	const eventFolder = path.join(__dirname, '../Events');
	const files = fs.readdirSync(eventFolder).filter(file => file.endsWith('.js'));

	for (const file of files) {
		const filePath = path.join(eventFolder, file);
		const event = require(filePath);

		if (event.rest) {
			if (event.once) {
				client.rest.once(event.name, (...args) => event.execute(...args, client));
			}
			else {
				client.rest.on(event.name, (...args) => event.execute(...args, client));
			}
		}
		else if (event.once) {
			client.once(event.name, (...args) => event.execute(...args, client));
		}
		else {
			client.on(event.name, (...args) => event.execute(...args, client));
		}
		continue;
	}
}

module.exports = {
	loadEvents,
};