// metro.config.js
const { getDefaultConfig } = require('@expo/metro-config');

const config = getDefaultConfig(__dirname);

config.transformer.unstable_allowRequireContext = true;

// Set EXPO_OS if missing
process.env.EXPO_OS = process.env.EXPO_OS || "android";

module.exports = config;
