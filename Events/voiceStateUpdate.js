const { Events, EmbedBuilder } = require('discord.js');

const { guildId, spamLog} = require('../config.json');

module.exports = {
    name: Events.VoiceStateUpdate,

    execute(oldState, newState) {
        if (newState.guild.id !== guildId) return;
        const user = newState.member.user;
        const guild = newState.guild;
        const channel = newState.channel;
        
        //Left
        if (oldState.channel && !newState.channel) {
            const embed = new EmbedBuilder()
                
            console.log(`${user.tag} left the voice channel in ${guild.name}`);
            console.log(`Channel: ${oldState.channel.name}`);
        } 

        //Join
        else if (!oldState.channel && newState.channel) {
            console.log(`${user.tag} joined the voice channel in ${guild.name}`);
            console.log(`Channel: ${newState.channel.name}`);
        }
    },
};