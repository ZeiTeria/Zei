const http = require('http');
const port = process.env.SERVER;

http.createServer(function(req, res) {
	res.write('I\'m alive');
	res.end();
}).listen(port);

console.log('[ON]'.green + ` Listening on http://localhost:${port}`);