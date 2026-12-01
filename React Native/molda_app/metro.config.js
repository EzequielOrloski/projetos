const { getDefaultConfig } = require('expo/metro-config');
const { mergeConfig } = require('@react-native/metro-config');

const config = {
  resolver: {
    sourceExts: ['js', 'jsx', 'ts', 'tsx', 'json', 'cjs', 'mjs'],
    assetExts: ['glb', 'gltf', 'png', 'jpg', 'stl', 'ttf'],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);