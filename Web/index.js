// Const
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const path = require('path');
const MongoStore = require('connect-mongo');

const { port } = require('../config.json');
const accountRoute = require('./routes/account');
const authRoute = require('./routes/auth');
const dashboardRoute = require('./routes/dashboard');
const supportRoute = require('./routes/support');

require('dotenv').config();
require('./stategies/discord');
require('colors');

// App
const app = express();

function isAuthorized(req, res, next) {
	if (req.user) {
		res.redirect('/dashboard');
	}
	else {
		next();
	}
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
	name: 'discord.oath',
	secret: `${process.env.SECRET}`,
	resave: false,
	saveUninitialized: false,
	cookie: {
		maxAge: 60000 * 60 * 24,
	},
	store: MongoStore.create({
		mongoUrl: `mongodb+srv://${process.env.USERNAME}:${process.env.PASSWORD}@discord.zl4ety5.mongodb.net/?retryWrites=true&w=majority`,
		autoRemove: 'interval',
		collectionName: 'sessions',
		dbName: 'database',
		autoRemoveInterval: 1,
		ttl: 14 * 24 * 60 * 60,
		touchAfter: 24 * 60 * 60,
		crypto: {
			secret: 'squirrel',
		},
	}),
}));

app.use(passport.initialize());
app.use(passport.session());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, './views'));
app.use(express.static(path.join(__dirname, './public')));

app.use('/account', accountRoute);
app.use('/auth', authRoute);
app.use('/dashboard', dashboardRoute);
app.use('/support', supportRoute);

app.use('/', isAuthorized, (req, res) => {
	res.render('home');
});

// Listen
app.listen(port, () => {
	console.log('[ON]'.green + ` Listening on http:/localhost:${port}`);
});