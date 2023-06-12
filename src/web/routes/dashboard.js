const { Router } = require('express');
const router = Router();

function isAuthorized(req, res, next) {
	if (req.user) {
		next();
	}
	else {
		res.redirect('/');
	}
}

router.get('/', isAuthorized, (req, res) => {
	res.render('dashboard');
});

router.get('/settings', isAuthorized, (req, res) => {
	res.send(200);
});

module.exports = router;