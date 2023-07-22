const fs = require('fs');
const path = require('path');
const { EmbedBuilder, WebhookClient, codeBlock } = require('discord.js');
const guildSchema = require('../Databases/Models/guilds');
require('colors');

const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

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

		const guilds = client.guilds.cache;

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

		const embed = new EmbedBuilder()
			.setTitle('✅・Saved Guild')
			.addFields([
				{
					name: 'Success',
					value: codeBlock(`Saved ${guilds.size} Guilds to the database`),
				},
			])
			.setColor(client.color.green);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embed],
		});
	}
	catch (error) {
		console.error('[ERROR]'.red + ` In ${__filename}`, error);

		const embed = new EmbedBuilder()
			.setTitle('❎・Saved Guild')
			.addFields([
				{
					name: 'Failed',
					value: codeBlock(' Failed to save guild to database.'),
				},
				{
					name: 'Error',
					value: codeBlock(error),
				},
			])
			.setColor(client.color.red);

		botLogChannel.send({
			username: 'Zei',
			embeds: [embed],
		});
	}
}


module.exports = {
	loadEvents,
	saveGuilds,
};