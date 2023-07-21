/* eslint-disable no-unused-vars */
const { Router } = require('express');
const router = Router();
require('colors');

const guildSchema = require('../Databases/Models/guild');
const discordUserSchema = require('../Databases/Models/discordUser');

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

router.use(function(err, req, res, next) {
	const statusCode = err.status || 500;

	res.status(statusCode).render(`error/${statusCode}`, { error: err });
});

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

	const option = {
		username: req.user.username,
		discordId: req.user.discordId,
		guilds: userGuilds,
		server: mutualGuilds,
		avatarURL: req.user.avatarURL,
		webhookURL: process.env.WEBHOOK,
		clientId: process.env.CLIENT,
	};

	res.render('dashboard', option);
});

router.get('/:guildId', isAuthorized, async (req, res) => {
	const guildId = req.params.guildId;

	try {
		const user = await discordUserSchema.findOne({
			discordId: req.user.discordId,
		});

		if (user) {
			const userGuild = user.guilds.find((g) => g.id === guildId);
			const option = {
				username: req.user.username,
				discordId: req.user.discordId,
				guilds: userGuild,
				avatarURL: req.user.avatarURL,
				webhookURL: process.env.WEBHOOK,
				clientId: process.env.CLIENT,
			};

			res.render('setting', option);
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

router.use(function(req, res, next) {
	res.status(404).render('error/404');
});

module.exports = router;