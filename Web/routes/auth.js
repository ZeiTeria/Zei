/* eslint-disable no-unused-vars */
const { Router } = require('express');
const passport = require('passport');
const router = Router();

router.use(function(err, req, res, next) {
	const statusCode = err.status || 500;

	res.status(statusCode).render(`error/${statusCode}`, { error: err });
});

router.get('/login', passport.authenticate('discord'));

router.get('/redirect', passport.authenticate('discord', {
	failureRedirect: '/forbidden',
	successRedirect: '/dashboard',
}));

router.get('/logout', (req, res) => {
	if (req.user) {
		req.logOut((err) => {
			if (err) {
				console.error(err);
			}
			res.redirect('/');
		});
	}
	else {
		res.redirect('/');
	}
});

router.get('/', (req, res) => {
	res.redirect('/');
});

router.use(function(req, res, next) {
	res.status(404).render('error/404');
});

module.exports = router;