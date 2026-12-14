const path = require('path');

// Resolve from the consuming app, including the CLI bundled with older RN releases.
const appRoot = process.cwd();
let supportsCodegenConfig = true;
try {
  const reactNative = require.resolve('react-native/package.json', {
    paths: [appRoot],
  });
  const cliAndroid = require.resolve(
    '@react-native-community/cli-platform-android/package.json',
    {
      paths: [appRoot, path.dirname(reactNative)],
    },
  );
  supportsCodegenConfig = parseInt(require(cliAndroid).version, 10) >= 9;
} catch (error) {
  // Expo can autolink without the community CLI.
  if (error.code !== 'MODULE_NOT_FOUND') {
    throw error;
  }
}

module.exports = {
  project: {
    android: {sourceDir: './example/android'},
    ios: {project: './example/ios/example.xcworkspace'},
  },
  dependency: {
    platforms: {
      android: supportsCodegenConfig
        ? {
            componentDescriptors: ['RNCProgressBarComponentDescriptor'],
            cmakeListsPath: '../android/src/main/jni/CMakeLists.txt',
          }
        : {},
    },
  },
};
