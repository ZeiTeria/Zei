const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Music',
    
	data: new SlashCommandBuilder()
        .setName('filter')
        .setDescription('Apply a filter to the music queue.')
		.addStringOption(option => 
			option
				.setName('filter')
				.setDescription('The name of the filter to apply.')
				.setRequired(true)
		)
		.setDMPermission(false),

	example: '/filter bassboost',

	inVoiceChannel: true,

	usage: ['/filter [filter name]'],

	async execute(interaction) {
		const queue = interaction.client.distube.getQueue(interaction);

    	if (!queue) {
    	    return interaction.reply({
    	        content: `${interaction.client.emotes.error} | There is nothing in the queue right now!`,
    	        ephemeral: true,
    	    });
    	}

    	const filter = interaction.options.getString('filter');

    	if (filter === 'off' && queue.filters.size) {
    	    queue.filters.clear();
    	} else if (Object.keys(interaction.client.distube.filters).includes(filter)) {
    	    if (queue.filters.has(filter)) {
    	        queue.filters.remove(filter);
    	    } else {
    	        queue.filters.add(filter);
    	    }
    	} else {
    	    return interaction.reply({
    	        content: `${interaction.client.emotes.error} | Not a valid filter`,
    	        ephemeral: true,
    	    });
    	}

    	interaction.reply({
    	    content: `Current Queue Filter: \`${queue.filters.names.join(', ') || 'Off'}\``,
    	    ephemeral: false,
    	});
	},
};	