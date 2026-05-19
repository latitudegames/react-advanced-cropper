const fs = require('fs');

function removeDirectory(directory) {
	if (fs.existsSync(directory)) {
		fs.rmSync(directory, { recursive: true, force: true });
	}
}

function run() {
	try {
		removeDirectory('./dist');
	} catch (err) {
		console.error(err);
		process.exit(1);
	}
}

run();
