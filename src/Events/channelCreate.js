const { Events, EmbedBuilder } = require('discord.js');

const { guildId, modLog } = require('../../config.json');
const { channelType } = require('../utils');
module.exports = {
	name: Events.ChannelCreate,

	execute(channel) {
		if (channel.guildId !== guildId) return;

		const embed = new EmbedBuilder()
			.setColor(channel.client.color.green)
			.setAuthor({ name: `${channel.guild.name}`, iconURL: `${channel.guild.iconURL()}` })
			.setTitle(`${channel.client.emotes.create} | Channel Created`)
			.setDescription(`<#${channel.id}>`)
			.addFields({ name: '**Name:**', value: `${channel.name}`, inline: true })
			.addFields({ name: '**Type:**', value: `${channelType(channel.type)}`, inline: true })
			.addFields({ name: '**Category:**', value: `${channel?.parent?.name ?? '-' }`, inline: true })
			.setFooter({ text: `ID: ${channel.id}` })
			.setTimestamp();

		channel.client.channels.cache.get(modLog).send({
			embeds: [embed],
		});
	},
};