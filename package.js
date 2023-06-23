const fs = require('fs');
const { exec } = require('child_process');
require('colors');

// Read the current version from package.json
const packageJson = JSON.parse(fs.readFileSync('package.json'));
const currentVersion = packageJson.version;

// Increment the version
const versionParts = currentVersion.split('.');
const major = Number(versionParts[0]);
const minor = Number(versionParts[1]);
const patch = Number(versionParts[2]);

if (minor % 1000 === 0) {
	versionParts[0] = (major + 1).toString();
	versionParts[1] = '0';
}
else if (patch % 100 === 0) {
	versionParts[1] = (minor + 1).toString();
	versionParts[2] = '0';
}
else {
	versionParts[2] = (patch + 1).toString();
}

// Update the package.json with the new version
packageJson.version = versionParts.join('.');
fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));

console.log(`[${packageJson.version}]`.green + ' Version updated');

exec('npm install', (error, stdout, stderr) => {
	if (error) {
		console.error('[ERROR]'.red + ` Executing 'npm install': ${error.message}`);
		return;
	}
	if (stderr) {
		console.error('[WARNING]'.red + ` NPM install: ${stderr}`);
	}
	console.log('[OUTPUT]'.yellow + ` : ${stdout}`);
});
