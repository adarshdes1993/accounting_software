// Self-destruct logic for React Native mobile frontend
// This function should be called on a single wrong attempt
import { Alert, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

async function selfDestruct() {
  try {
    await AsyncStorage.clear(); // Clear all local storage
  } catch (e) {
    // Ignore errors
  }

  Alert.alert(
    'App Destroyed',
    'This app has self-destructed due to a wrong attempt. Please reinstall.',
    [
      {
        text: 'OK',
        onPress: () => {
          BackHandler.exitApp();
        },
      },
    ],
    { cancelable: false }
  );
}

export default selfDestruct;