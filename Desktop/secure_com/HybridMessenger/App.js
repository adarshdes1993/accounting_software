import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainTabs from './src/navigation/MainTabs';
import theme from './src/theme';

export default function App() {
  return (
    <NavigationContainer theme={{
      colors: {
        primary: theme.colors.whatsappGreen,
        background: 'white',
        card: theme.colors.whatsappGreen,
        text: 'white',
        border: 'transparent',
      }
    }}>
      <StatusBar backgroundColor={theme.colors.whatsappGreen} barStyle="light-content" />
      <SafeAreaProvider>
        <MainTabs />
      </SafeAreaProvider>
    </NavigationContainer>
  );
}
