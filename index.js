/* eslint-disable no-unused-vars */
require('dotenv').config();
require('colors');

if (process.argv.includes('app')) {
	require('./App/index');
}

if (process.argv.includes('web')) {
	require('./Web/index');
}