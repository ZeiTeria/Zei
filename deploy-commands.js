//Declare Variable
const { REST, Routes, User } = require('discord.js');
const { clientId, guildId, channelId, userId } = require('./config.json');
const fs = require('node:fs');
const path = require('node:path');
require('dotenv').config();

const rest = new REST().setToken(process.env.TOKEN);
const commands = [];
const foldersPath = path.join(__dirname, 'Commands');
const commandFolders = fs.readdirSync(foldersPath);

//Push Public Commands
for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		if ('data' in command && 'execute' in command) {
			commands.push(command.data.toJSON());
			if (command.aliases) {
				command.aliases.forEach(alias => {
				  const aliasCommand = {
					...command.data.toJSON(),
					name: alias,
				  };
				  commands.push(aliasCommand);
				})
			}
		} else {
			console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
		}
	}
}

(async () => {
	try {
		console.log(`Started refreshing ${commands.length} application (/) commands.`);
		
		//All
		const data = await rest.put(
			Routes.applicationCommands(clientId),
			{ body: commands },
		);

		//Guild Only
		//const data = await rest.put(
		//	Routes.applicationGuildCommand(clientId, guildId),
		//	{ body: commands },
		//);

		console.log(`Successfully reloaded ${data.length} application (/) commands.`);

		//Push Private Commands
		if (userId) {
			const privateCommandsPath = path.join(foldersPath, 'Private');
			const privateCommandFiles = fs.readdirSync(privateCommandsPath).filter(file => file.endsWith('.js'));
			const privateCommands = privateCommandFiles.map(file => require(path.join(privateCommandsPath, file)));
			const filteredCommands = privateCommands.filter(command => command.data.name && command.data.name.length > 0);
		 	(filteredCommands.length > 0) {
				const permissions = [{					
					id: userId,					
					type: 'USER',					
					permission: true				
				}];
				const body = {
					permissions,
					commands: filteredCommands.map(command => command.data.toJSON())
				};
				await rest.put(Routes.applicationCommandPermissions(clientId), { body });
				console.log(`Successfully registered ${filteredCommands.length} private slash commands.`);
			} 
		}
	} catch (error) {
		console.error(error);
	}
})();



// const privateCommandsFolder = './Commands/Private';
// if (fs.existsSync(privateCommandsFolder)) {
// 	const privateCommandFiles = fs.readdirSync(privateCommandsFolder).filter(file => file.endsWith('.js'));
// 	for (const file of privateCommandFiles) {
// 	  const command = require(`${privateCommandsFolder}/${file}`);
// 	  const authorizedUser = command.authorizedUsers || [];
// 	  if (authorizedUser.includes(userId)) {
// 		if ('data' in command && 'execute' in command) {
// 			commands.push(command.data.toJSON());
// 			if (command.aliases) {
// 				command.aliases.forEach(alias => {
// 				  const aliasCommand = {
// 					...command.data.toJSON(),
// 					name: alias,
// 				  };
// 				  commands.push(aliasCommand);
// 				})
// 			}
// 		} else {
// 			console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
// 		}
// 	  }
// 	}
//   }
