// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add this fix:
config.resolver.assetExts.push('png');

module.exports = config;
