# Changelog

## [1.1.0](https://github.com/react-native-progress-view/progress-bar-android/compare/v1.0.5...v1.1.0) (2026-12-14)

### Features

* Add Fabric support for the Android progress bar and update the new-architecture example to React Native 0.71. [#90](https://github.com/react-native-progress-view/progress-bar-android/pull/90), [#96](https://github.com/react-native-progress-view/progress-bar-android/pull/96)

### Compatibility fixes

* Fix the non-Android fallback for React Native 0.79 while preserving the previous CommonJS export. [#118](https://github.com/react-native-progress-view/progress-bar-android/pull/118)
* Resolve autolinking configuration from the consuming app so Expo, Fabric and older Community CLI versions can load the Android library. [#116](https://github.com/react-native-progress-view/progress-bar-android/pull/116)

### Maintenance

* Restore Android example builds in CI and automate npm publishing from reviewed release PRs. [#120](https://github.com/react-native-progress-view/progress-bar-android/pull/120), [#121](https://github.com/react-native-progress-view/progress-bar-android/pull/121)
