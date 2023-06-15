const fs = require('fs');

async function changeConfig(channel, id) {
	const configContent = fs.readFileSync('./config.json', 'utf-8');
	const config = JSON.parse(configContent);

	config[channel] = id;

	const updatedConfigContent = JSON.stringify(config, null, 2);

	fs.writeFileSync('./config.json', updatedConfigContent);
}

module.exports = {
	changeConfig,
};