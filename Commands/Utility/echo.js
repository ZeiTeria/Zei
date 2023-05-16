const { SlashCommandBuilder, ChannelType } = require('discord.js');
const wait = require('node:timers/promises').setTimeout;

module.exports = {
	aliases: [],

	category: 'Utility',

	cooldown: 10,

	data: new SlashCommandBuilder()
        .setName('echo')
	    .setDescription('Copy your input.')
	    .addStringOption(option =>
		    option
				.setName('text')
			    .setDescription('The input to echo back')
                .setRequired(true)
                .setMinLength(1)
			    .setMaxLength(2000)
		)
	    .addChannelOption(option =>
		    option
				.setName('channel')
			    .setDescription('The channel to echo into')
			    .addChannelTypes(ChannelType.GuildText)
		)
		.setDMPermission(false),

	example: '/echo Hello World #Test',

	usage: ['/echo [text] (channel)'],
		
	async execute(interaction) {
		const text = interaction.options.getString('text');
		const channel = interaction.options.getChannel('channel');

        if(channel) {
            await interaction.client.channels.cache.get(channel.id).send(`${text}`);
        } else {        
            await interaction.client.channels.cache.get(interaction.channelId).send(`${text}`);
        }
		
		await interaction.reply({ 
			content : `${interaction.client.emotes.success} | Done!` , 
			ephemeral: true,
		});
		await wait(3000);
		return interaction.deleteReply();
	},
};