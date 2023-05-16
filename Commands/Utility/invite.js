const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	aliases: [],

	category: 'Utility',

	data: new SlashCommandBuilder()
		.setName('invite')
		.setDescription('Invite bot to your server.')
		.addUserOption(option => 
			option
				.setName('target').setDescription('The bot')
		),

    example: '/invite @World',

	usage: ['/invite (bot)'],
	
	async execute(interaction) {
		const bot = interaction.options.getUser('target');

        if(!bot) {
            return interaction.reply({
                content: `https://discord.com/api/oauth2/authorize?client_id=1105421006270636122&permissions=8&scope=bot`,
                ephemeral: false,
            });
        } else {
            if(!bot.bot) {
                return interaction.reply({
                    content: `${bot.tag} is not a bot`,
                    ephemeral: true,
                });
            }
            
            const botId = bot.id;
            
            await interaction.reply({
                content: `https://discord.com/api/oauth2/authorize?client_id=${botId}&permissions=8&scope=bot`,
                ephemeral: false,
            });
        }		
	},
};