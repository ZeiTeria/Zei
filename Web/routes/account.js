const { Router } = require('express');
const router = Router();

const guildSchema = require('../../Models/guild');

function isAuthorized(req, res, next) {
	if (req.user) {
		next();
	}
	else {
		res.redirect('/');
	}
}

async function getGuildData() {
	const guildData = await guildSchema.find();
	return guildData;
}

function formatDate(date) {
	const options = {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: 'numeric',
		minute: 'numeric',
		timeZoneName: 'short',
	};
	return date.toLocaleString(undefined, options);
}


router.get('/', isAuthorized, async (req, res) => {
	const servers = await getGuildData();
	const userGuilds = req.user.guilds;
	const mutualGuilds = [];

	for (const userGuild of userGuilds) {
		for (const server of servers) {
			if ((userGuild.id === server.id) && ((userGuild.permissions & 0x8) === 0x8 || (userGuild.permissions & 0x20) === 0x20)) {
				mutualGuilds.push(userGuild);
			}
		}
	}

	res.render('account', {
		username: req.user.username,
		discordId: req.user.discordId,
		guilds: userGuilds,
		server: mutualGuilds,
		avatarURL: `https://cdn.discordapp.com/avatars/${req.user.discordId}/${req.user.avatar}.webp`,
		date: formatDate(req.user.date),
	});
});

module.exports = router;