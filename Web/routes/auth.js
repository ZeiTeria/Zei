const { Router } = require('express');
const passport = require('passport');
const router = Router();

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

module.exports = router;