require('dotenv').config();

async function bugReport(interaction) {
	const command = interaction.fields.getTextInputValue('command');
	const description = interaction.fields.getTextInputValue('description');

	const payload = new FormData();

	const payloadJson = {
		username: `${interaction.user.username}`,
		avatar_url: `${interaction.user.displayAvatarURL()}`,
		content: '**Bug Report:**',
		embeds: [{
			title: `・Command Reported: **${command}**`,
			description: `**Description:** ${description}`,
			fields: [
				{
					name: 'User Id',
					value: `${interaction.user.id}`,
				},
				{
					name: 'Member',
					value: `${interaction.member}`,
				},
				{
					name: 'Server Id',
					value: `${interaction.guildId || 'No server provided'}`,
				},
			],
			color: 16742156,
			footer: {
				text: `Modal Id: ${interaction.id}`,
			},
			timestamp: new Date().toISOString(),
		}],
	};

	payload.append('payload_json', JSON.stringify(payloadJson));

	fetch(process.env.WEBHOOK, {
		method: 'POST',
		body: payload,
	});

	await interaction.reply({
		content: `${interaction.client.emotes.success} | Done!`,
		ephemeral: true,
	});
}

module.exports = {
	bugReport,
};