/* eslint-disable no-unused-vars */
const { Router } = require('express');
const router = Router();

const guildSchema = require('../Databases/Models/guild');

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
		date: formatDate(req.user.date),
	};

	res.render('account', option);
});

router.use(function(req, res, next) {
	res.status(404).render('error/404');
});

module.exports = router;