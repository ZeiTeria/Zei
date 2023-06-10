const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { clientId, guildId, channelId, userId } = require('./config.json');

/**
 * @param {string} channel
 * @param {number} id
*/

async function changeConfig(channel, id){
    const configContent = fs.readFileSync('./config.json', 'utf-8');
    const config = JSON.parse(configContent);

    config[channel] = id;

    const updatedConfigContent = JSON.stringify(config, null, 2);

    fs.writeFileSync('./config.json', updatedConfigContent);
};

/**
 * @param {number} channel
*/

function channelType(channel) {
    let channelName;

    switch(channel) {
        case 0:
            channelName = "Text Channel"
        break;

        case 1:
            channelName = "Direct Message"
        break;

        case 2:
            channelName = "Voice Channel"
        break;

        case 3:
            channelName = "Group Direct Message"
        break;

        case 4:
            channelName = "Category"
        break;

        case 5:
            channelName = "News Channel"
        break;

        case 10:
            channelName = "News Thread"
        break;

        case 11:
            channelName = "Public Thread"
        break;

        case 12:
            channelName = "Private Thread"
        break;

        case 13:
            channelName = "Stage Channel"
        break;

        case 14:
            channelName = "Directory"
        break;
        
        case 15:
            channelName = "Forum"
        break;

        default:
            channelName = 'Unknown Channel Type';
        break;
    }

    return channelName;
}

/**
 * @param {number} commandId
*/

function deleteCommands(commandId) {
    const rest = new REST().setToken(process.env.TOKEN);
    const commands = [];
    const foldersPath = path.join(__dirname, './Commands');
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

    //ALL
    rest.delete(Routes.applicationCommand(clientId, commandId))
	    .then(() => console.log('Successfully deleted application command'))
	    .catch(console.error);

    //Guild Only
    //rest.delete(Routes.applicationGuildCommand(clientId, guildId, commandId))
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
};

function deployCommands() {
    const rest = new REST().setToken(process.env.TOKEN);
    const commands = [];
    const foldersPath = path.join(__dirname, './Commands');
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
    	} catch (error) {
    		console.error(error);
    	}
    })();
};

/**
 * @param {url} url
 */

async function makeRequest(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {      
            throw new Error(`HTTP request failed with status ${response.status}`);
        }
        const body = await response.json();
        return body;
    } catch (error) {
        console.error('Error calling', url, ':', error);
    }
}   

/**
 * @param {string} eventName
 */

async function runEvent(eventName) {
    const eventsPath = path.join(__dirname, './Events');
    const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

    for (const file of eventFiles) {
        const filePath = path.join(eventsPath, file);
        const event = require(filePath);

        console.log(event.name);

        if (event.name.toLowerCase() === eventName.toLowerCase()) {
            event.execute();
            return true;
        };
    };
};

/**
 * @param {string} functionName
*/

function searchFunction(functionName, folderPath = './Commands' ,visitedDirs = []) {
    const files = fs.readdirSync(folderPath);
    const filesUsingFunction = [];

    visitedDirs.push(folderPath);

    for (const file of files) {
        const filePath = path.join(folderPath, file);
        const stats = fs.statSync(filePath);

        if (stats.isDirectory() && !visitedDirs.includes(filePath)) {
            const nestedFiles = searchFunction(functionName, filePath, visitedDirs); // Recursively search subdirectories
            filesUsingFunction.push(...nestedFiles);
        } else if (stats.isFile()) {
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            if (fileContent.includes(functionName)) {
                filesUsingFunction.push(filePath);
            }
        }
    }

    return filesUsingFunction;
}

/**
 * @param {type} queue  
*/

function status(queue) {
    return `Volume: \`${queue.volume}%\` | Filter: \`${queue.filters.names.join(', ') || 'Off'}\` | Loop: \`${queue.repeatMode ? (queue.repeatMode === 2 ? 'All Queue' : 'This Song') : 'Off'}\` | Autoplay: \`${queue.autoplay ? 'On' : 'Off'}\``;
};


module.exports = {
    changeConfig,
    channelType,
    deleteCommands,
    deployCommands,
    makeRequest,
    runEvent,
    searchFunction,
    status,
}