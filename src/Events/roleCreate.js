const { Events, EmbedBuilder } = require('discord.js');

const { guildId, modLog } = require('../../config.json');

module.exports = {
	name: Events.GuildRoleCreate,

	execute(role) {
		if (role.guild.id !== guildId) return;

		const embed = new EmbedBuilder()
			.setColor(role.client.color.green)
			.setAuthor({ name: `${role.guild.name}`, iconURL: `${role.guild.iconURL()}` })
			.setTitle(`${role.client.emotes.create} | Role Created`)
			.setDescription(`**Name:** ${role.name}`)
			.setFooter({ text: `ID: ${role.id}` })
			.setTimestamp();
		role.client.channels.cache.get(modLog).send({
			embeds: [embed],
		});
	},
};