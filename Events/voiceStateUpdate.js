const { Events, EmbedBuilder } = require('discord.js');

const { guildId, spamLog } = require('../config.json');

module.exports = {
    name: Events.VoiceStateUpdate,

    execute(oldState, newState) {
        if (newState.guild.id !== guildId) return;

        //Left
        if (oldState.channel && !newState.channel) {
            const embed = new EmbedBuilder()
                .setColor(newState.client.color.red)
                .setAuthor({ name: `${newState.member.user.tag}`, iconURL: `${newState.member.user.displayAvatarURL()}` })
                .setTitle(`${newState.client.emotes.delete} | Left Voice Channel`)
                .setDescription(`<@${newState.member.user.id}> **Left** <#${oldState.channel.id}>`)
                .setFooter({ text: `ID: ${newState.member.user.id}` })
                .setTimestamp();
            oldState.client.channels.cache.get(spamLog).send({ embeds: [embed] });
        }

        //Join
        else if (!oldState.channel && newState.channel) {
            const embed = new EmbedBuilder()
                .setColor(newState.client.color.green)
                .setAuthor({ name: `${newState.member.user.tag}`, iconURL: `${newState.member.user.displayAvatarURL()}` })
                .setTitle(`${newState.client.emotes.create} | Joined Voice Channel`)
                .setDescription(`<@${newState.member.user.id}> **Join** <#${newState.channel.id}>`)
                .setFooter({ text: `ID: ${newState.member.user.id}` })
                .setTimestamp();
            newState.client.channels.cache.get(spamLog).send({ embeds: [embed] });
        }
    },
};