/* eslint-disable no-unused-vars */
const { Router } = require('express');
const fs = require('fs');
require('dotenv').config();
const router = Router();

function isAuthorized(req, res, next) {
	if (req.user) {
		next();
	}
	else {
		res.redirect('/');
	}
}

router.use(function(err, req, res, next) {
	const statusCode = err.status || 500;

	res.status(statusCode).render(`error/${statusCode}`, { error: err });
});

router.get('/', isAuthorized, (req, res) => {
	const option = {
		username: req.user.username,
		discordId: req.user.discordId,
		guilds: req.user.guilds,
		avatarURL: req.user.avatarURL,
		webhookURL: process.env.WEBHOOK,
		clientId: process.env.CLIENT,
	};

	res.render('game', option);
});

router.get('/:name', isAuthorized, (req, res) => {
	const name = req.params.name;
	const viewPath = `Web/Views/games/${name}.ejs`;

	fs.access(viewPath, fs.constants.F_OK, (err) => {
		if (err) {
			res.status(404).render('error/404');
		}
		else {
			const option = {
				username: req.user.username,
				discordId: req.user.discordId,
				guilds: req.user.guilds,
				avatarURL: req.user.avatarURL,
				webhookURL: process.env.WEBHOOK,
				clientId: process.env.CLIENT,
			};

			res.render(`games/${name}`, option);
		}
	});
});

router.use(function(req, res, next) {
	res.status(404).render('error/404');
});

module.exports = router;
