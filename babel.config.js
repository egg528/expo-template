module.exports = function (api) {
  api.cache(true);
  return {
    // NativeWind: jsxImportSource + preset 두 줄이 전부다. reanimated/worklets babel 플러그인은
    // babel-preset-expo가 자동 주입하므로 여기에 수동 추가하면 "Duplicate plugin" 에러가 난다.
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
  };
};
