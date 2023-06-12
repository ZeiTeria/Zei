const { Events, EmbedBuilder } = require('discord.js');

const { guildId, spamLog } = require('../../config.json');

module.exports = {
	name: Events.MessageDelete,

	execute(message) {
		if (message.author.bot) return;
		if (message.guildId !== guildId) return;

		const embed = new EmbedBuilder()
			.setColor(message.client.color.red)
			.setAuthor({ name: `${message.author.tag}`, iconURL: `${message.author.displayAvatarURL()}` })
			.setTitle(`${message.client.emotes.delete} | Message Deleted`)
			.addFields({ name: `**In <#${message.channelId}>:** `, value: `${message.content}` })
			.setFooter({ text: `Message ID: ${message.id}` })
			.setTimestamp();
		message.client.channels.cache.get(spamLog).send({
			embeds: [embed],
		});
	},
};