const { Events, EmbedBuilder } = require('discord.js');

const { guildId, modLog } = require('../../config.json');
const { channelType } = require('../utils');

module.exports = {
	name: Events.ChannelUpdate,

	execute(oldChannel, newChannel) {
		if (newChannel.guildId !== guildId) return;

		const embed = new EmbedBuilder()
			.setColor(newChannel.client.color.blue)
			.setAuthor({ name: `${newChannel.guild.name}`, iconURL: `${newChannel.guild.iconURL()}` })
			.setTitle(`${newChannel.client.emotes.repeat} | Channel Updated`)
			.addFields({
				name: '**From:**',
				value: `**Name:** ${oldChannel.name}
				**Type:** ${channelType(oldChannel.type)}
				**Category:** ${oldChannel?.parent?.name ?? '-' }`,
			})
			.addFields({
				name: '**To:**',
				value: `**Name:** ${newChannel.name}
				**Type:** ${channelType(newChannel.type)}
				**Category:** ${newChannel?.parent?.name ?? '-' }
				**Position:** ${newChannel.position + 1}`,
			})
			.setFooter({ text: `ID: ${newChannel.id}` })
			.setTimestamp();
		newChannel.client.channels.cache.get(modLog).send({
			embeds: [embed],
		});
	},
};