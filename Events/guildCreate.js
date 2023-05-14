const { Events } = require('discord.js');

module.exports = {
	name: Events.GuildCreate,

	execute(client, guild) {
        client.distube.createQueue(guild.id, { textChannel: guild.channels.cache.find(channel => channel.type === 'GUILD_TEXT') })
	},
};