const fs = require('fs');
const { exec } = require('child_process');
require('colors');

// Read the current version from package.json
const packageJsonPath = 'package.json';
const packageLockJsonPath = 'package-lock.json';

const packageJson = JSON.parse(fs.readFileSync(packageJsonPath));
const packageLockJson = JSON.parse(fs.readFileSync(packageLockJsonPath));

const currentVersion = packageJson.version;

// Increment the version
const versionParts = currentVersion.split('.');
const major = Number(versionParts[0]);
const minor = Number(versionParts[1]);
const patch = Number(versionParts[2]);

if (patch < 100) {
	versionParts[2] = (patch + 1).toString();
}
else if (minor < 100) {
	versionParts[1] = (minor + 1).toString();
	versionParts[2] = '0';
}
else {
	versionParts[0] = (major + 1).toString();
	versionParts[1] = '0';
	versionParts[2] = '0';
}

const newVersion = versionParts.join('.');

packageJson.version = newVersion;
packageLockJson.version = newVersion;
packageLockJson.packages['']['version'] = newVersion;

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
fs.writeFileSync(packageLockJsonPath, JSON.stringify(packageLockJson, null, 2));

console.log(`[${newVersion}]`.green + ' Version updated');

// Github
exec(`git add . && git commit -m "${newVersion}" && git push`, (error, stdout, stderr) => {
	if (error) {
		console.error('[ERROR]'.red + ` ${error.message}`);
		return;
	}
	if (stderr) {
		if (stderr.includes('warning:')) {
			console.error('[WARNING]'.yellow + ' Command execution:');
			console.error(stderr);
		}
		else {
			console.error('[ERROR]'.red + ' Command execution:');
			console.error(stderr);
			return;
		}
	}
	console.log('[SUCCESS]'.green + ' Changes pushed to GitHub');
	console.log('[OUTPUT]'.yellow);
	console.log(stdout);
});

// Install NPM
// exec('npm install', (error, stdout, stderr) => {
// 	if (error) {
// 		console.error('[ERROR]'.red + ` Executing 'npm install': ${error.message}`);
// 		return;
// 	}
// 	if (stderr) {
// 		console.error('[WARNING]'.red + ` NPM install: ${stderr}`);
// 	}
// 	console.log('[OUTPUT]'.yellow + ` : ${stdout}`);
// });
