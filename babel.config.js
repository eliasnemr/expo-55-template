/**
 * NativeWind v5 — `nativewind/babel` wires react-native-css + worklets in the right order.
 */
module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo', 'nativewind/babel'],
    };
};
