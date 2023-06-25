const fs = require('fs');
const path = require('path');
const guildSchema = require('../../Models/guild');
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

async function saveGuilds(client) {
	try {
		await guildSchema.deleteMany();
		const guilds = await client.guilds.cache;

		const guildData = guilds.map(guild => ({
			id: guild.id,
			name: guild.name,
			icon: guild.icon,
			users: guild.memberCount,
		}));

		for (const guild of guildData) {
			await guildSchema.create({
				id: guild.id,
				name: guild.name,
				icon: guild.icon,
				users: guild.users,
			});
		}

		console.log('[SUCCESS]'.green + ` ${guilds.size} Guilds saved to the database.`);
	}
	catch (error) {
		console.error('[ERROR]'.red + ` ${error}`);
	}
}

module.exports = {
	loadEvents,
	saveGuilds,
};