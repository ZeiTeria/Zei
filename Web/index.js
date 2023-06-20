// Const
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const path = require('path');
const MongoStore = require('connect-mongo');

const { port } = require('../config.json');
const accountRoute = require('./Routes/account');
const authRoute = require('./Routes/auth');
const dashboardRoute = require('./Routes/dashboard');
const supportRoute = require('./Routes/support');

require('dotenv').config();
require('./Strategies/discord');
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
app.set('views', path.join(__dirname, './Views'));
app.use(express.static(path.join(__dirname, './Public')));

app.use('/test', (req, res) => {
	res.render('test');
});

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