//Declare Variable
const { REST, Routes } = require('discord.js');
const { clientId, guildId, token } = require('./config.json');
const fs = require('node:fs');
const path = require('node:path');

const commands = [];
const foldersPath = path.join(__dirname, 'Commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		if ('data' in command && 'execute' in command) {
			commands.push(command.data.toJSON());
		} else {
			console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
		}
	}
}

const rest = new REST().setToken(token);

//ALL
rest.delete(Routes.applicationCommand(clientId, '1105803587608641588'))
	.then(() => console.log('Successfully deleted application command'))
	.catch(console.error);

//Guild Only
//rest.delete(Routes.applicationGuildCommand(clientId, guildId, 'commandId'))
//	.then(() => console.log('Successfully deleted guild command'))
//	.catch(console.error);

//ALL COMMANDS
//rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: [] })
//	.then(() => console.log('Successfully deleted all guild commands.'))
//	.catch(console.error);

//GUILD ONLY ALL COMMANDS
//rest.put(Routes.applicationCommands(clientId), { body: [] })
//	.then(() => console.log('Successfully deleted all application commands.'))
//	.catch(console.error);
