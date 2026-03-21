const process = require('node:process');
const {
	activeWindow: activeWindowMacOS,
	openWindows: openWindowsMacOS,
	activeWindowSync: activeWindowSyncMacOS,
	openWindowsSync: openWindowsSyncMacOS
} = require('./lib/macos.js');
const {
	activeWindow: activeWindowLinux,
	openWindows: openWindowsLinux,
	activeWindowSync: activeWindowSyncLinux,
	openWindowsSync: openWindowsSyncLinux
} = require('./lib/linux.js');
const {
	activeWindow: activeWindowWindows,
	openWindows: openWindowsWindows,
	activeWindowSync: activeWindowSyncWindows,
	openWindowsSync: openWindowsSyncWindows,
} = require('./lib/windows.js');

async function activeWindow(options) {
	if (process.platform === 'darwin') {
		return activeWindowMacOS(options);
	}

	if (process.platform === 'linux') {
		return activeWindowLinux(options);
	}

	if (process.platform === 'win32') {
		return activeWindowWindows(options);
	}

	throw new Error('macOS, Linux, and Windows only');
}

function activeWindowSync(options) {
	if (process.platform === 'darwin') {
		return activeWindowSyncMacOS(options);
	}

	if (process.platform === 'linux') {
		return activeWindowSyncLinux(options);
	}

	if (process.platform === 'win32') {
		return activeWindowSyncWindows(options);
	}

	throw new Error('macOS, Linux, and Windows only');
}

async function openWindows(options) {
	if (process.platform === 'darwin') {
		return openWindowsMacOS(options);
	}

	if (process.platform === 'linux') {
		return openWindowsLinux(options);
	}

	if (process.platform === 'win32') {
		return openWindowsWindows(options);
	}

	throw new Error('macOS, Linux, and Windows only');
}

function openWindowsSync(options) {
	if (process.platform === 'darwin') {
		return openWindowsSyncMacOS(options);
	}

	if (process.platform === 'linux') {
		return openWindowsSyncLinux(options);
	}

	if (process.platform === 'win32') {
		return openWindowsSyncWindows(options);
	}

	throw new Error('macOS, Linux, and Windows only');
}

// Note to self: The `main` field in package.json is required for pre-gyp.
module.exports = { activeWindow, activeWindowSync, openWindows, openWindowsSync }