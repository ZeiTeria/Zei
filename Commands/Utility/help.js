const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');

module.exports = {
	aliases: ['h'],

	category: 'Utility',

    cooldown: 5,

	data: new SlashCommandBuilder()
		.setName('help')
		.setDescription('Display a list of available commands and their usage.'),
        
	async execute(interaction) {
        const embed = new EmbedBuilder()
            .setTitle('Available Commands')
            .setDescription('Display a list of available commands and their usage.')
            .setColor('#00ff00')
            .setThumbnail('https://cdn.dribbble.com/users/3571186/screenshots/6979987/_1.gif');

        const commands = [];
        const foldersPath = path.join(__dirname, '../../Commands');
        const commandFolders = fs.readdirSync(foldersPath);
            
        for (const folder of commandFolders) {
            if (folder === 'Private') continue;
            const commandsPath = path.join(foldersPath, folder);
            const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
            for (const file of commandFiles) {
                const filePath = path.join(commandsPath, file);
                const command = require(filePath);
                commands.push({ name: command.data.name, description: command.data.description, category: folder });
            }
        }
        
        const categories = [...new Set(commands.map(command => command.category))];

        for (const category of categories) {
            const categoryCommands = commands.filter(command => command.category === category);
            const commandList = categoryCommands.map(command => `**${command.name}**: ${command.description}`).join('\n');
            embed.addFields({ name: `${category} Commands`, value: commandList });
            embed.addFields({ name: '\u200B', value: '\u200B' },);
        }

        interaction.reply({ 
            embeds: [embed],
            ephemeral: false,
        });
	},
};