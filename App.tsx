import './global.css';
import { GluestackUIProvider } from './components/ui/gluestack-ui-provider';
import { NavigationContainer, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export type RootStackParamList = {
    Home: undefined;
    About: undefined;
};

declare global {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace ReactNavigation {
        // eslint-disable-next-line @typescript-eslint/no-empty-object-type
        interface RootParamList extends RootStackParamList {}
    }
}

const Stack = createNativeStackNavigator<RootStackParamList>();

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

function HomeScreen({ navigation }: HomeScreenProps) {
    return (
        <View className='flex-1 items-center justify-center gap-4 bg-white'>
            <Text className='text-xl font-bold text-blue-600'>Playground · Home</Text>
            <Text className='text-sm text-neutral-600'>Gluestack · NativeWind · React Navigation</Text>
            <Text className='text-base font-medium text-blue-600' onPress={() => navigation.navigate('About')}>
                Go to About →
            </Text>
        </View>
    );
}

function AboutScreen() {
    return (
        <View className='flex-1 items-center justify-center bg-neutral-100'>
            <Text className='text-lg font-semibold text-neutral-800'>About</Text>
        </View>
    );
}

export default function App() {
    return (
        <GluestackUIProvider mode='system'>
            <ThemeProvider value={DefaultTheme}>
                <NavigationContainer theme={DefaultTheme}>
                    <Stack.Navigator>
                        <Stack.Screen name='Home' component={HomeScreen} options={{ title: 'Home' }} />
                        <Stack.Screen name='About' component={AboutScreen} options={{ title: 'About' }} />
                    </Stack.Navigator>
                </NavigationContainer>
            </ThemeProvider>
            <StatusBar style='auto' />
        </GluestackUIProvider>
    );
}
