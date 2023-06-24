const { Router } = require('express');
require('dotenv').config();
const router = Router();

function isAuthorized(req, res, next) {
	if (req.user) {
		next();
	}
	else {
		res.render('unauthorized');
	}
}

router.get('/', isAuthorized, (req, res) => {
	res.render('home', {
		username: req.user.username,
		discordId: req.user.discordId,
		guilds: req.user.guilds,
		avatarURL: req.user.avatarURL,
		webhookURL: process.env.WEBHOOK,
	});
});

module.exports = router;