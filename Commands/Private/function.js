const { SlashCommandBuilder } = require('discord.js');
const { searchFunction } = require('../../utils')

module.exports = {
	aliases: [],

	category: "Private",

	cooldown: 0,

	data: new SlashCommandBuilder()
		.setName('function')
		.setDescription('Search Specific Function.')
		.addStringOption(option => 
            option
                .setName('name')
                .setDescription('Function Name')
				.setRequired(true)
        ),
	
	example: '/name changeConfig',

	usage: ['/cid [name]'],
				
	async execute(interaction) {
		const functionName = interaction.options.getString('name');

        const filesUsingFunction = searchFunction(functionName);

        console.log(`Files using the function "${functionName}":`);
        for (const file of filesUsingFunction) {
            console.log(file);
        }
		
		await interaction.reply({
			content : `${interaction.client.emotes.success} | Done!`, 
			ephemeral: true,
		});
	},
};