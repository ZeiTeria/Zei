const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: "Private",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('re')
		.setDescription('Runs a client event.')
		.addStringOption(option => 
			option
				.setName('name')
				.setDescription('Event name')   
				.setRequired(true)
		),
	
	example: '/re messageDelete',

	usage: ['/re [name]'],
				
	async execute(interaction) {
        const eventName = interaction.options.getString('name');
        const event = interaction.client.events.get(eventName);

        if (!eventHandler) {
            return interaction.reply({ 
                content: `${interaction.client.emotes.error} | Invalid event name.`, 
                ephemeral: true 
            });
        };

        event(interaction);
		
		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`, 
			ephemeral: true,
		});
	},
};