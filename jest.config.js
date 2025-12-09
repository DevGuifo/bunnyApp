module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|react-native-vector-icons|react-native-config|react-native-fs)/)',
  ],
  setupFilesAfterEnv: ['./jest.setup.js'],
};
