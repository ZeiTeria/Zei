/* eslint-disable no-unused-vars */
const { Router } = require('express');
require('dotenv').config();
const router = Router();
require('colors');

router.use(function(err, req, res, next) {
	const statusCode = err.status || 500;

	res.status(statusCode).render(`error/${statusCode}`, { error: err });
});

router.get('/', async (req, res) => {
	res.render('birthday');
});

router.use(function(req, res, next) {
	res.status(404).render('error/404');
});

module.exports = router;