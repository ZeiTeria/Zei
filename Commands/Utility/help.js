const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { userId, modId } = require('../../config.json')

module.exports = {
	aliases: [],

	category: 'Utility',

    cooldown: 5,

	data: new SlashCommandBuilder()
		.setName('help')
		.setDescription('Display a list of available commands and their usage.')
        .addSubcommand(subcommand =>
		    subcommand
			    .setName('fun')
    			.setDescription('Display a list of Fun Commands')
		)
        .addSubcommand(subcommand =>
		    subcommand
			    .setName('moderation')
    			.setDescription('Display a list of Moderation Commands')
		)
        .addSubcommand(subcommand =>
		    subcommand
			    .setName('music')
    			.setDescription('Display a list of Music Commands')
		)
        .addSubcommand(subcommand =>
		    subcommand
			    .setName('private')
    			.setDescription('You are not allowed to use this')
		)
        .addSubcommand(subcommand =>
		    subcommand
			    .setName('utility')
    			.setDescription('Display a list of Utility Commands')
		),

    example: '/help Utility',

	usage: ['/help [category]'],
        
	async execute(interaction) {

        const option = interaction.options.getSubcommand();
        const folder = option.charAt(0).toUpperCase() + option.slice(1);

        if (folder === "Private" && interaction.user.id !== userId) {
            return interaction.reply({ 
                content: `${interaction.client.emotes.error} | This command can only be used by certain users.`, 
                ephemeral: true 
            });
        }

        if (folder === "Moderation" && ( !modId.some(roleId => interaction.member.roles.cache.has(roleId)) || !interaction.member.permissions.has("ADMINISTRATOR") )) {
            return interaction.reply({ 
                content: `${interaction.client.emotes.error} | This command can only be used by admin.`, 
                ephemeral: true ,
            });
        }

        
        const embed = new EmbedBuilder()
            .setTitle(`${folder} Commands`)
            .setDescription(`Display a list of available ${folder} commands and their usage.`)
            .setColor(interaction.client.color.yellow)
            .setThumbnail('https://cdn.dribbble.com/users/3571186/screenshots/6979987/_1.gif')
            .setTimestamp();

        const commands = [];
        const commandsPath = path.join(__dirname, `../../Commands/${folder}`);
        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

        for (const file of commandFiles) {
            const filePath = path.join(commandsPath, file);
            const command = require(filePath);
            commands.push({ 
                category: command.category,
                description: command.data.description,
                example: command.example,
                name: command.data.name, 
                usage: command.usage,
            });
        }

        for (const command of commands) {
            const fields = [
                { name: 'Description', value: command.description },
                { name: 'Usage', value: `**${Array.isArray(command.usage) ? command.usage.join(', ') : command.usage}**` }
            ];

            if (command.example) {
                fields.push({ name: 'Example', value: `**${command.example}**` });
            }

            embed.addFields({ name: command.name, value: fields.map(field => `• ${field.name}: ${field.value}`).join('\n') });
        }

        interaction.reply({ 
            embeds: [embed],
            ephemeral: false,
        });
	},
};