const { Events, EmbedBuilder } = require('discord.js');

const { guildId, spamLog } = require('../config.json');

module.exports = {
	name: Events.MessageUpdate,

	execute(oldMessage, newMessage) {
		if (newMessage.author.bot) return;
		if(newMessage.guildId !== guildId) return;

		const embed = new EmbedBuilder()
            .setColor(newMessage.client.color.blue)
			.setAuthor({ name: `${newMessage.author.tag}`, iconURL: `${newMessage.author.displayAvatarURL()}`})
			.setTitle(`${newMessage.client.emotes.repeat} | Message Edited`)
			.addFields({name: `**In <#${newMessage.channelId}>:**`, value: `[Jump to Message](https://discordapp.com/channels/${newMessage.guildId}/${newMessage.channelId}/${newMessage.id})`})
			.addFields({name: `**From:**`, value: `${oldMessage.content}`})
			.addFields({name: `**To:**`, value: `${newMessage.content}`})
			.setFooter({text: `Message ID: ${newMessage.id}`})
			.setTimestamp();
        newMessage.client.channels.cache.get(spamLog).send({ 
			embeds: [embed]
		});
	},
};