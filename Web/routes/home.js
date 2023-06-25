const { Router } = require('express');
require('dotenv').config();
const router = Router();

function isAuthorized(req, res, next) {
	if (req.user) {
		next();
	}
	else {
		res.render('main');
	}
}

router.get('/', isAuthorized, (req, res) => {
	const option = {
		username: req.user.username,
		discordId: req.user.discordId,
		guilds: req.user.guilds,
		avatarURL: req.user.avatarURL,
		webhookURL: process.env.WEBHOOK,
		clientId: process.env.CLIENT,
	};
	res.render('home', option);
});

module.exports = router;