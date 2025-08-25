module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // The old Reanimated plugin has been replaced by the worklets plugin
      'react-native-worklets/plugin',
    ],
  };
};
