/* eslint-disable no-unused-vars */
const { EmbedBuilder } = require('discord.js');
const { channelType } = require('./commands');
require('colors');

function handleLogs(client) {
	const logSchema = require('../Databases/Models/logs.js');

	async function send_log(guildId, embed) {
		try {
			const data = await logSchema.findOne({ Guild: guildId });

			if (!data || !data.Channel) return;

			const LogChannel = client.channels.cache.get(data.Channel);

			if (!LogChannel) return;

			embed.setTimestamp();

			await LogChannel.send({ embeds: [embed] });
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);
		}
	}

	client.on('messageDelete', (message) => {
		if (message.author.bot) return;

		const embed = new EmbedBuilder()
			.setColor(message.client.color.red)
			.setAuthor({ name: `${message.guild.name}`, iconURL: `${message.guild.iconURL()}` })
			.setTitle('Message Deleted!')
			.setDescription(`
			**Author : ** <@${message.author.id}> - *${message.author.username}*
			**Channel : ** <#${message.channel.id}> - *${message.channel.name}*
			**Deleted Message : **\`${message.content.replace(/`/g, '\'')}\``,
			)
			.setFooter({ text: `Message ID: ${message.id}` });

		return send_log(message.guild.id, embed);
	});

	// Channel Topic Updating
	client.on('guildChannelTopicUpdate', (channel, oldTopic, newTopic) => {
		const embed = new EmbedBuilder()
			.setTitle('Topic Updated!')
			.setAuthor({ name: `${channel.guild.name}`, iconURL: `${channel.guild.iconURL()}` })
			.setColor(channel.client.color.blue)
			.setDescription(`
			**In:** ${channel}
			**From:** \`${oldTopic}\`
			**To:** \`${newTopic}\``,
			);

		return send_log(channel.guild.id, embed);
	});

	// // Channel Permission Updating
	// client.on('guildChannelPermissionsUpdate', (channel, oldPermissions, newPermissions) => {
	// 	const embed = new EmbedBuilder()
	// 		.setTitle('Permission Updated!')
	// 		.setAuthor({ name: `${channel.guild.name}`, iconURL: `${channel.guild.iconURL()}` })
	// 		.setColor(channel.client.color.blue)
	// 		.setDescription(`${channel} **permissions updated!**`);

	// 	return send_log(channel.guild.id, embed);
	// });

	// unhandled Guild Channel Update
	client.on('unhandledGuildChannelUpdate', (oldChannel, newChannel) => {
		const embed = new EmbedBuilder()
			.setTitle('Channel Updated!')
			.setColor(newChannel.client.color.blue)
			.setAuthor({ name: `${newChannel.guild.name}`, iconURL: `${newChannel.guild.iconURL()}` })
			.setDescription(`<#${oldChannel.id}> was edited but discord-logs couldn't find what was updated...`)
			.setFooter({ text: `ID: ${oldChannel.id}` });

		return send_log(oldChannel.guild.id, embed);
	});

	// Member Started Boosting
	client.on('guildMemberBoost', (member) => {
		const embed = new EmbedBuilder()
			.setTitle('User Started Boosting!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.pink)
			.setDescription(`
			${member}
			**Has started boosting** ${member.guild.name}!`,
			);
		return send_log(member.guild.id, embed);
	});

	// Member Unboosted
	client.on('guildMemberUnboost', (member) => {
		const embed = new EmbedBuilder()
			.setTitle('User Stopped Boosting!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.pink)
			.setDescription(`
			${member}
			**Has stopped boosting** ${member.guild.name}!`,
			);

		return send_log(member.guild.id, embed);
	});

	// Member Got Role
	client.on('guildMemberRoleAdd', (member, role) => {
		const embed = new EmbedBuilder()
			.setTitle('User Got Role!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.green)
			.setDescription(`
			${member}
			**Got the ${role} role**`,
			);

		return send_log(member.guild.id, embed);
	});

	// Member Lost Role
	client.on('guildMemberRoleRemove', (member, role) => {
		const embed = new EmbedBuilder()
			.setTitle('User Lost Role!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.red)
			.setDescription(`
			${member}
			**Lost the ${role} role**`,
			);

		return send_log(member.guild.id, embed);
	});

	// Nickname Changed
	client.on('guildMemberNicknameUpdate', (member, oldNickname, newNickname) => {
		const embed = new EmbedBuilder()
			.setTitle('Nickname Updated!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.blue)
			.setDescription(`
			${member}
			**From:** \`${oldNickname}\`
			**To:** \`${newNickname}\``,
			);

		return send_log(member.guild.id, embed);
	});

	// Member Joined
	client.on('guildMemberAdd', (member) => {
		const embed = new EmbedBuilder()
			.setTitle('User Joined!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.green)
			.setDescription(`
			**Member:** ${member} (\`${member.user.id}\`) \`${member.user.username}\``,
			member.user.displayAvatarURL({ dynamic: true }),
			);

		return send_log(member.guild.id, embed);
	});

	// Member Leaved
	client.on('guildMemberRemove', (member) => {
		const embed = new EmbedBuilder()
			.setTitle('User Left!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.red)
			.setDescription(`
			**Member:** ${member} (\`${member.user.id}\`) \`${member.user.username}\``,
			member.user.displayAvatarURL({ dynamic: true }),
			);

		return send_log(member.guild.id, embed);
	});

	// Server Boost Level Up
	client.on('guildBoostLevelUp', (guild, oldLevel, newLevel) => {
		const embed = new EmbedBuilder()
			.setTitle('Server Boost Level Up!')
			.setAuthor({ name: `${guild.name}`, iconURL: `${guild.iconURL()}` })
			.setColor(guild.client.color.pink)
			.setDescription(`
			${guild.name} 
			**Reached boost level:** ${newLevel}`,
			);

		return send_log(guild.id, embed);
	});

	// Server Boost Level Down
	client.on('guildBoostLevelDown', (guild, oldLevel, newLevel) => {
		const embed = new EmbedBuilder()
			.setTitle('Server Boost Level Down!')
			.setAuthor({ name: `${guild.name}`, iconURL: `${guild.iconURL()}` })
			.setColor(guild.client.color.pink)
			.setDescription(`
			${guild.name} 
			**From:** ${oldLevel}
			**To:** ${newLevel}`,
			);

		return send_log(guild.id, embed);
	});

	// Banner Added
	client.on('guildBannerAdd', (guild, bannerURL) => {
		const embed = new EmbedBuilder()
			.setTitle('Server Got a New Banner!')
			.setAuthor({ name: `${guild.name}`, iconURL: `${guild.iconURL()}` })
			.setColor(guild.client.color.green)
			.setImage(bannerURL);

		return send_log(guild.id, embed);
	});

	// AFK Channel Added
	client.on('guildAfkChannelAdd', (guild, afkChannel) => {
		const embed = new EmbedBuilder()
			.setTitle('AFK Channel Added!')
			.setAuthor({ name: `${guild.name}`, iconURL: `${guild.iconURL()}` })
			.setColor(guild.client.color.green)
			.setDescription(`
			${guild.name} 
			**Has a new afk channel:** ${afkChannel}`,
			);

		return send_log(guild.id, embed);
	});

	// Guild Vanity Add
	client.on('guildVanityURLAdd', (guild, vanityURL) => {
		const embed = new EmbedBuilder()
			.setTitle('Vanity Link Added!')
			.setAuthor({ name: `${guild.name}`, iconURL: `${guild.iconURL()}` })
			.setColor(guild.client.color.green)
			.setDescription(`
			${guild.name} 
			**Has a vanity link:** ${vanityURL}`,
			);

		return send_log(guild.id, embed);
	});

	// Guild Vanity Remove
	client.on('guildVanityURLRemove', (guild, vanityURL) => {
		const embed = new EmbedBuilder()
			.setTitle('Vanity Link Removed!')
			.setAuthor({ name: `${guild.name}`, iconURL: `${guild.iconURL()}` })
			.setColor(guild.client.color.red)
			.setDescription(`
			${guild.name} 
			**Has removed its vanity URL:** ${vanityURL}`,
			);

		return send_log(guild.id, embed);
	});

	// Guild Vanity Link Updated
	client.on('guildVanityURLUpdate', (guild, oldVanityURL, newVanityURL) => {
		const embed = new EmbedBuilder()
			.setTitle('Vanity Link Updated!')
			.setAuthor({ name: `${guild.name}`, iconURL: `${guild.iconURL()}` })
			.setColor(guild.client.color.blue)
			.setDescription(`
			${guild.name} 
			**From:** ${oldVanityURL}
			**To:** ${newVanityURL}!`,
			);

		return send_log(guild.id, embed);
	});

	// Message Pinned
	client.on('messagePinned', (message) => {
		const embed = new EmbedBuilder()
			.setTitle('Message Pinned!')
			.setAuthor({ name: `${message.guild.name}`, iconURL: `${message.guild.iconURL()}` })
			.setColor(message.client.color.yellow)
			.setDescription(`
			${message} 
			**Has been pinned by** ${message.author}`,
			);

		return send_log(message.guild.id, embed);
	});

	// Message Edited
	client.on('messageContentEdited', (message, oldContent, newContent) => {
		if (message.author.bot) return;

		const embed = new EmbedBuilder()
			.setTitle('Message Edited!')
			.setAuthor({ name: `${message.guild.name}`, iconURL: `${message.guild.iconURL()}` })
			.setColor(message.client.color.blue)
			.setDescription(`
			**In <#${message.channel.id}>:** [Jump to Message](https://discordapp.com/channels/${message.guild.id}/${message.channel.id}/${message.id})
			**From:** \`${oldContent}\`
			**To:** \`${newContent}\`
			**By** ${message.author}`,
			)
			.setFooter({ text: `Message ID: ${message.id}` });

		return send_log(message.guild.id, embed);
	});

	// // Role Position Updated
	// client.on('rolePositionUpdate', (role, oldPosition, newPosition) => {
	// 	const embed = new EmbedBuilder()
	// 		.setTitle('Role Position Updated!')
	// 		.setAuthor({ name: `${role.guild.name}`, iconURL: `${role.guild.iconURL()}` })
	// 		.setColor(role.client.color.blue)
	// 		.setDescription(`
	// 		${role}
	// 		**From:** ${oldPosition}
	// 		**To:** ${newPosition}`,
	// 		);

	// 	return send_log(role.guild.id, embed);
	// });

	// // Role Permission Updated
	// client.on('rolePermissionsUpdate', (role, oldPermissions, newPermissions) => {
	// 	const embed = new EmbedBuilder()
	// 		.setTitle('Role Permission Updated!')
	// 		.setAuthor({ name: `${role.guild.name}`, iconURL: `${role.guild.iconURL()}` })
	// 		.setColor(role.client.color.blue)
	// 		.setColor('Green')
	// 		.setDescription(`
	// 		${role}
	// 		**From:** ${oldPermissions}
	// 		**To:** ${newPermissions}`,
	// 		);

	// 	return send_log(role.guild.id, embed);
	// });

	// // Username Updated
	// client.on('userUsernameUpdate', (user, oldUsername, newUsername) => {
	// 	const embed = new EmbedBuilder()
	// 		.setTitle('Username Updated!')
	// 		.setAuthor({ name: `${user.guild.name}`, iconURL: `${user.guild.iconURL()}` })
	// 		.setColor(user.client.color.blue)
	// 		.setDescription(`
	// 		${user}
	// 		**From:** ${oldUsername}
	// 		**To:** ${newUsername}`,
	// 		);

	// 	return send_log(user.guild.id, embed);
	// });

	// // Discriminator Updated
	// client.on('userDiscriminatorUpdate', (user, oldDiscriminator, newDiscriminator) => {
	// 	const embed = new EmbedBuilder()
	// 		.setTitle('Discriminator Updated!')
	// 		.setColor('Green')
	// 		.setDescription(`
	// 		${user}
	// 		**From:** ${oldDiscriminator}
	// 		**To:** ${oldDiscriminator}`,
	// 		);

	// 	return send_log(user.guild.id, embed);
	// });

	// Joined VC
	client.on('voiceChannelJoin', (member, channel) => {
		const embed = new EmbedBuilder()
			.setTitle('Voice Channel Joined!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.green)
			.setDescription(`
			${member} 
			**Joined** ${channel}`,
			);

		return send_log(member.guild.id, embed);
	});

	// Left VC
	client.on('voiceChannelLeave', (member, channel) => {
		const embed = new EmbedBuilder()
			.setTitle('Voice Channel Left!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.red)
			.setDescription(`
			${member} 
			**Left** ${channel}`,
			);

		return send_log(member.guild.id, embed);
	});

	// VC Switch
	client.on('voiceChannelSwitch', (member, oldChannel, newChannel) => {
		const embed = new EmbedBuilder()
			.setTitle('Voice Channel Switched!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.blue)
			.setDescription(`
			${member} 
			**From:** ${oldChannel}
			**To:** ${newChannel}`,
			);

		return send_log(member.guild.id, embed);
	});

	// VC Mute
	client.on('voiceChannelMute', (member, muteType) => {
		const embed = new EmbedBuilder()
			.setTitle('User Muted!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.red)
			.setDescription(`
			${member} 
			**Became muted!** ( type: ${muteType} )`,
			);

		return send_log(member.guild.id, embed);
	});

	// VC Unmute
	client.on('voiceChannelUnmute', (member, oldMuteType) => {
		const embed = new EmbedBuilder()
			.setTitle('User Unmuted!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.green)
			.setDescription(`
			${member} 
			**Became unmuted!**`,
			);

		return send_log(member.guild.id, embed);
	});

	// VC Defean
	client.on('voiceChannelDeaf', (member, deafType) => {
		const embed = new EmbedBuilder()
			.setTitle('User Deafend!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.red)
			.setDescription(`
			${member} 
			**Became deafed!** ( type: ${deafType} )`,
			);

		return send_log(member.guild.id, embed);
	});

	// VC Undefean
	client.on('voiceChannelUndeaf', (member, deafType) => {
		const embed = new EmbedBuilder()
			.setTitle('User Undeafend!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.green)
			.setDescription(`
			${member}
			**Became undeafed!**`,
			);

		return send_log(member.guild.id, embed);
	});

	// User Started to Stream
	client.on('voiceStreamingStart', (member, voiceChannel) => {
		const embed = new EmbedBuilder()
			.setTitle('User Started to Stream!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.green)
			.setDescription(`
			${member} 
			**Started streaming in** ${voiceChannel}`,
			);

		return send_log(member.guild.id, embed);
	});

	// User Stopped to Stream
	client.on('voiceStreamingStop', (member, voiceChannel) => {
		const embed = new EmbedBuilder()
			.setTitle('User Stopped to Stream!')
			.setAuthor({ name: `${member.guild.name}`, iconURL: `${member.guild.iconURL()}` })
			.setColor(member.client.color.red)
			.setDescription(`
			${member} 
			**Stopped streaming in** ${voiceChannel}`,
			);

		return send_log(member.guild.id, embed);
	});

	// Member Became Offline
	client.on('guildMemberOffline', (member, oldStatus) => {
		const embed = new EmbedBuilder()
			.setTitle('User Offline!')
			.setColor(member.client.color.red)
			.setDescription(`
			${member} 
			**Went offline!**`,
			);

		return send_log(member.guild.id, embed);
	});

	// Member Became Online
	client.on('guildMemberOnline', (member, newStatus) => {
		const embed = new EmbedBuilder()
			.setTitle('User Online!')
			.setColor(member.client.color.green)
			.setDescription(`
			${member} 
			**Is now** ${newStatus}!`,
			);

		return send_log(member.guild.id, embed);
	});

	// Role Created
	client.on('roleCreate', (role) => {
		const embed = new EmbedBuilder()
			.setTitle('Role Created!')
			.setAuthor({ name: `${role.guild.name}`, iconURL: `${role.guild.iconURL()}` })
			.setColor(role.client.color.green)
			.setDescription(`
			**Role:** ${role}
			**Rolename:** ${role.name}
			**RoleID:** ${role.id}
			**HEX Code:** ${role.hexColor}
			**Position:** ${role.position}`,
			);

		return send_log(role.guild.id, embed);
	});

	// Role Deleted
	client.on('roleDelete', (role) => {
		const embed = new EmbedBuilder()
			.setTitle('Role Deleted')
			.setAuthor({ name: `${role.guild.name}`, iconURL: `${role.guild.iconURL()}` })
			.setColor(role.client.color.red)
			.setDescription(`
			**Role:** ${role}
			**Rolename:** ${role.name}
			**RoleID:** ${role.id}
			**HEX Code:** ${role.hexColor}
			**Position:** ${role.position}`,
			);

		return send_log(role.guild.id, embed);
	});

	// User Banned
	client.on('guildBanAdd', ({ guild, user }) => {
		const embed = new EmbedBuilder()
			.setTitle('User Banned')
			.setColor(guild.client.color.red)
			.setDescription(`
			**User:** ${user} (\`${user.id}\`) \`${user.username}\``,
			user.displayAvatarURL({ dynamic: true }),
			);

		return send_log(guild.id, embed);
	});

	// User Unbanned
	client.on('guildBanRemove', ({ guild, user }) => {
		const embed = new EmbedBuilder()
			.setTitle('User Unbanned')
			.setColor(guild.client.color.green)
			.setDescription(`
			**User:** ${user} (\`${user.id}\`) \`${user.username}\``,
			user.displayAvatarURL({ dynamic: true }),
			);

		return send_log(guild.id, embed);
	});

	// Channel Created
	client.on('channelCreate', (channel) => {
		const embed = new EmbedBuilder()
			.setColor(channel.client.color.green)
			.setAuthor({ name: `${channel.guild.name}`, iconURL: `${channel.guild.iconURL()}` })
			.setTitle('Channel Created')
			.setDescription(`<#${channel.id}>`)
			.addFields({ name: '**Name:**', value: `${channel.name}`, inline: true })
			.addFields({ name: '**Type:**', value: `${channelType(channel.type)}`, inline: true })
			.addFields({ name: '**Category:**', value: `${channel?.parent?.name ?? '-'}`, inline: true })
			.setFooter({ text: `ID: ${channel.id}` });

		return send_log(channel.guild.id, embed);
	});

	// Channel Deleted
	client.on('channelDelete', (channel) => {
		const embed = new EmbedBuilder()
			.setColor(channel.client.color.red)
			.setAuthor({ name: `${channel.guild.name}`, iconURL: `${channel.guild.iconURL()}` })
			.setTitle('Channel Deleted')
			.addFields({ name: '**Name:**', value: `${channel.name}`, inline: true })
			.addFields({ name: '**Type:**', value: `${channelType(channel.type)}`, inline: true })
			.addFields({ name: '**Category:**', value: `${channel?.parent?.name ?? '-'}`, inline: true })
			.setFooter({ text: `ID: ${channel.id}` });

		return send_log(channel.guild.id, embed);
	});
}

module.exports = {
	handleLogs,
};