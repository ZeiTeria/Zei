const { Router } = require('express');
const router = Router();
require('colors');

const guildSchema = require('../../Models/guild');
const discordUserSchema = require('../../Models/discordUser');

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

	res.render('dashboard', {
		username: req.user.username,
		discordId: req.user.discordId,
		guilds: userGuilds,
		server: mutualGuilds,
		avatarURL: `https://cdn.discordapp.com/avatars/${req.user.discordId}/${req.user.avatar}.webp`,
	});
});

router.get('/:guildId', isAuthorized, async (req, res) => {
	const guildId = req.params.guildId;

	try {
		const user = await discordUserSchema.findOne({
			discordId: req.user.discordId,
		});

		if (user) {
			const userGuild = user.guilds.find((g) => g.id === guildId);
			res.render('setting', {
				username: req.user.username,
				discordId: req.user.discordId,
				guilds: userGuild,
				avatarURL: `https://cdn.discordapp.com/avatars/${req.user.discordId}/${req.user.avatar}.webp`,
			});
		}
		else {
			res.render('error', { message: 'Guild not found' });
		}
	}
	catch (error) {
		console.error('[ERROR]'.red + ` ${error}`);
		res.render('error', { message: 'An error occurred' });
	}
});


module.exports = router;