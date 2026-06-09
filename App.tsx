import { View, LogBox } from 'react-native';

LogBox.ignoreLogs(['The app is running using the Legacy Architecture']);
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  useFonts,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
} from '@expo-google-fonts/nunito';
import {
  useFonts as usePoppinsFonts,
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
  Poppins_900Black,
} from '@expo-google-fonts/poppins';
import { AuthProvider } from './src/contexts/auth.context';
import { NavigationRoutes } from './src/routes';

import './src/styles/global.css';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [nunitoLoaded] = useFonts({
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Nunito_900Black,
  });

  const [poppinsLoaded] = usePoppinsFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
    Poppins_900Black,
  });

  if (!nunitoLoaded || !poppinsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#FAFAF8' }} />;
  }

  return (
    <>
      <StatusBar style="dark" hidden={false} />
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AuthProvider>
          <NavigationRoutes />
        </AuthProvider>
      </GestureHandlerRootView>
    </>
  );
}
