import type { ExpoConfig } from '@expo/config';

const config: ExpoConfig = {
    name: 'Padel Playground',
    slug: 'padel-playground',
    scheme: 'padelplayground',
    version: '0.0.1',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    splash: {
        backgroundColor: '#ffffff',
    },
    ios: {
        bundleIdentifier: 'com.example.padelplayground',
        supportsTablet: true,
    },
    android: {
        adaptiveIcon: {
            backgroundColor: '#ffffff',
        },
        package: 'com.example.padelplayground',
    },
    web: {
        bundler: 'metro',
        output: 'single',
    },
};

export default config;
