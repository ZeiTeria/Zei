const { EmbedBuilder, REST, Routes, WebhookClient, codeBlock } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('colors');
require('dotenv').config();

const { color } = require('../../config.json');

const clientId = process.env.CLIENT;
// const guildId = process.env.GUILD;
// const userId = process.env.USER;
const botLogChannel = new WebhookClient({
	id: process.env.BOT_WEBHOOK_ID,
	token: process.env.BOT_WEBHOOK,
});

function channelType(channel) {
	let channelName;

	switch (channel) {
		case 0:
			channelName = 'Text Channel';
			break;

		case 1:
			channelName = 'Direct Message';
			break;

		case 2:
			channelName = 'Voice Channel';
			break;

		case 3:
			channelName = 'Group Direct Message';
			break;

		case 4:
			channelName = 'Category';
			break;

		case 5:
			channelName = 'News Channel';
			break;

		case 10:
			channelName = 'News Thread';
			break;

		case 11:
			channelName = 'Public Thread';
			break;

		case 12:
			channelName = 'Private Thread';
			break;

		case 13:
			channelName = 'Stage Channel';
			break;

		case 14:
			channelName = 'Directory';
			break;

		case 15:
			channelName = 'Forum';
			break;

		default:
			channelName = 'Unknown Channel Type';
			break;
	}

	return channelName;
}

function deleteCommands(commandId) {
	const rest = new REST().setToken(process.env.TOKEN);
	const commands = [];
	const foldersPath = path.join(__dirname, '../Commands');
	const commandFolders = fs.readdirSync(foldersPath);

	for (const folder of commandFolders) {
		if (folder === 'Prefix') continue;

		const commandsPath = path.join(foldersPath, folder);
		const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

		for (const file of commandFiles) {
			const filePath = path.join(commandsPath, file);
			const command = require(filePath);

			if ('data' in command && 'execute' in command) {
				commands.push(command.data.toJSON());
			}
			else {
				console.log('[WARNING]'.yellow + ` The command at ${filePath} is missing a required "data" or "execute" property.`);

				const embed = new EmbedBuilder()
					.setTitle('🚨・Unhandled Delete Commands Function')
					.addFields([
						{
							name: 'Warn',
							value: codeBlock(` The command at ${filePath} is missing a required "data" or "execute" property.`),
						},
					])
					.setColor(color.yellow);

				botLogChannel.send({
					username: 'Zei',
					embeds: [embed],
				});
			}
		}
	}

	// ALL
	rest.delete(Routes.applicationCommand(clientId, commandId))
		.then(() => {
			console.log('[SUCCESS]'.green + ' Deleted interaction command');

			const embed = new EmbedBuilder()
				.setTitle('✅・Deleted Interaction Commands')
				.addFields([
					{
						name: 'Success',
						value: codeBlock(` Deleted command with id: ${commandId}.`),
					},
				])
				.setColor(color.green);

			botLogChannel.send({
				username: 'Zei',
				embeds: [embed],
			});
		})
		.catch(error => {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);

			const embed = new EmbedBuilder()
				.setTitle('❎・Deleted Interaction Commands')
				.addFields([
					{
						name: 'Failed',
						value: codeBlock(' Failed to delete interaction commands.'),
					},
					{
						name: 'Error',
						value: codeBlock(error),
					},
				])
				.setColor(color.red);

			botLogChannel.send({
				username: 'Zei',
				embeds: [embed],
			});
		});

	// Guild Only
	// rest.delete(Routes.applicationGuildCommand(clientId, guildId, commandId))
	//	.then(() => console.log('[SUCCESS]'.green + ' Deleted guild command'))
	//	.catch(console.error);

	// ALL COMMANDS
	// rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: [] })
	//	.then(() => console.log('[SUCCESS]'.green + ' Deleted all guild commands.'))
	//	.catch(console.error);

	// GUILD ONLY ALL COMMANDS
	// rest.put(Routes.applicationCommands(clientId), { body: [] })
	//	.then(() => console.log('[SUCCESS]'.green + ' Deleted all application commands.'))
	//	.catch(console.error);
}

function deployCommands() {
	const rest = new REST().setToken(process.env.TOKEN);
	const commands = [];
	const skippedCommands = [];
	const foldersPath = path.join(__dirname, '../Commands');
	const commandFolders = fs.readdirSync(foldersPath);

	// Push Public Commands
	for (const folder of commandFolders) {
		if (folder === 'Prefix') continue;

		const commandsPath = path.join(foldersPath, folder);
		const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

		for (const file of commandFiles) {
			const filePath = path.join(commandsPath, file);
			const command = require(filePath);

			if ('data' in command && 'execute' in command) {
				if ((command.isTest) || (command.isDeveloper && process.env.CLIENT === '1130008571548012585')) {
					skippedCommands.push(command.data.name);
					continue;
				}

				commands.push(command.data.toJSON());

				if (command.aliases) {
					command.aliases.forEach(alias => {
						const aliasCommand = {
							...command.data.toJSON(),
							name: alias,
						};
						commands.push(aliasCommand);
					});
				}
			}
			else {
				console.log('[WARNING]'.yellow + ` The command at ${filePath} is missing a required "data" or "execute" property.`);

				const embed = new EmbedBuilder()
					.setTitle('🚨・Unhandled Deploy Commands Function')
					.addFields([
						{
							name: 'Warn',
							value: codeBlock(` The command at ${filePath} is missing a required "data" or "execute" property.`),
						},
					])
					.setColor(color.yellow);

				botLogChannel.send({
					username: 'Zei',
					embeds: [embed],
				});
			}
		}
	}

	console.log('[SKIP]'.blue + ' Skipped commands:', skippedCommands);

	(async () => {
		try {
			console.log('[START]'.blue + ` Refreshing ${commands.length} application (/) commands.`);

			// All
			const data = await rest.put(
				Routes.applicationCommands(clientId),
				{ body: commands },
			);

			// Guild Only
			// const data = await rest.put(
			//	Routes.applicationGuildCommand(clientId, guildId),
			//	{ body: commands },
			// );

			console.log('[SUCCESS]'.green + ` Reloaded ${data.length} interaction (/) commands.`);

			const embed = new EmbedBuilder()
				.setTitle('✅・Deployed Interaction Commands')
				.addFields([
					{
						name: 'Success',
						value: codeBlock(` Deployed ${data.length} interaction commands.`),
					},
				])
				.setColor(color.green);

			botLogChannel.send({
				username: 'Zei',
				embeds: [embed],
			});
		}
		catch (error) {
			console.error('[ERROR]'.red + ` In ${__filename}`, error);

			const embed = new EmbedBuilder()
				.setTitle('❎・Deployed Interaction Commands')
				.addFields([
					{
						name: 'Failed',
						value: codeBlock(' Failed to deploy interaction commands.'),
					},
					{
						name: 'Error',
						value: codeBlock(error),
					},
				])
				.setColor(color.red);

			botLogChannel.send({
				username: 'Zei',
				embeds: [embed],
			});
		}
	})();
}

function deployPrefixCommands(client) {
	const filesPath = path.join(__dirname, '../Commands/Prefix');
	const files = fs.readdirSync(filesPath).filter(file => file.endsWith('.js'));
	console.log('[START]'.blue + ` Refreshing ${files.length} prefix commands.`);
	for (const file of files) {
		const commandName = file.split('.')[0];
		const command = require(`${filesPath}/${file}`);

		client.prefixCommands.set(commandName, command);
	}
	console.log('[SUCCESS]'.green + ` Reloaded ${files.length} prefix commands.`);

	const embed = new EmbedBuilder()
		.setTitle('✅・Deployed Prefix Commands')
		.addFields([
			{
				name: 'Success',
				value: codeBlock(` Deployed ${files.length} prefix commands.`),
			},
		])
		.setColor(color.green);

	botLogChannel.send({
		username: 'Zei',
		embeds: [embed],
	});
}

function formatBytes(a, b) {
	const c = 1024;
	const d = b || 2;
	const e = ['B', 'KB', 'MB', 'GB', 'TB'];
	const f = Math.floor(Math.log(a) / Math.log(c));

	return parseFloat((a / Math.pow(c, f)).toFixed(d)) + '' + e[f];
}

function loadCommands(client) {
	const foldersPath = path.join(__dirname, '../Commands');
	const commandFolders = fs.readdirSync(foldersPath);

	for (const folder of commandFolders) {
		if (folder === 'Prefix') continue;

		const commandsPath = path.join(foldersPath, folder);
		const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

		for (const file of commandFiles) {
			const filePath = path.join(commandsPath, file);
			const command = require(filePath);

			if ('data' in command && 'execute' in command) {
				client.commands.set(command.data.name, command);
			}
			else {
				console.log('[WARNING]'.yellow + ` The command at ${filePath} is missing a required 'data' or 'execute' property.`);

				const embed = new EmbedBuilder()
					.setTitle('🚨・Unhandled Load Commands Function')
					.addFields([
						{
							name: 'Warn',
							value: codeBlock(` The command at ${filePath} is missing a required "data" or "execute" property.`),
						},
					])
					.setColor(color.yellow);

				botLogChannel.send({
					username: 'Zei',
					embeds: [embed],
				});
			}
			continue;
		}
	}
}

async function makeRequest(url) {
	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`HTTP request failed with status ${response.status}`);
		}
		const body = await response.json();
		console.log(body);
		return body;
	}
	catch (error) {
		console.error('[ERROR]'.red + ' Calling', url, ':', error);
	}
}

function searchFunction(functionName, folderPath = path.join(__dirname, '../Commands'), visitedDirs = []) {
	const files = fs.readdirSync(folderPath);
	const filesUsingFunction = [];

	visitedDirs.push(folderPath);

	for (const file of files) {
		const filePath = path.join(folderPath, file);
		const stats = fs.statSync(filePath);

		if (stats.isDirectory() && !visitedDirs.includes(filePath)) {
			const nestedFiles = searchFunction(functionName, filePath, visitedDirs);
			filesUsingFunction.push(...nestedFiles);
		}
		else if (stats.isFile()) {
			const fileContent = fs.readFileSync(filePath, 'utf-8');
			if (fileContent.includes(functionName)) {
				filesUsingFunction.push(filePath);
			}
		}
	}

	return filesUsingFunction;
}

module.exports = {
	channelType,
	deleteCommands,
	deployCommands,
	deployPrefixCommands,
	formatBytes,
	loadCommands,
	makeRequest,
	searchFunction,
};