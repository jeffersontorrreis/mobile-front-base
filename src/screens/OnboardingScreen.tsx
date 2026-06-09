import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  Dimensions,
  Linking,
  Alert,
} from 'react-native';
import { Asset } from 'expo-asset';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../routes';

const { width, height } = Dimensions.get('window');

const IMAGES = [
  require('../assets/photo1.jpg'),
  require('../assets/photo2.jpg'),
  require('../assets/photo3.jpg'),
  require('../assets/photo4.jpg'),
];

const AUTO_ADVANCE_MS = 4000;

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
}

async function openPDF(module: number) {
  try {
    const asset = Asset.fromModule(module);
    await asset.downloadAsync();
    if (asset.localUri) {
      await Linking.openURL(asset.localUri);
    } else if (asset.uri) {
      await Linking.openURL(asset.uri);
    }
  } catch {
    Alert.alert('Erro', 'Não foi possível abrir o documento.');
  }
}

export function OnboardingScreen({ navigation }: Props) {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % IMAGES.length);
    }, AUTO_ADVANCE_MS);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % IMAGES.length);
    startTimer();
  };

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
    startTimer();
  };

  return (
    <View style={{ flex: 1, width, height }}>
      <Image
        source={IMAGES[current]}
        style={{ width, height, position: 'absolute' }}
        resizeMode="cover"
      />

      {/* dark overlay at bottom */}
      <View
        className="absolute bottom-0 left-0 right-0"
        style={{ height: height * 0.45, backgroundColor: 'rgba(0,0,0,0.55)' }}
      />

      {/* progress indicators */}
      <View className="absolute top-14 left-0 right-0 flex-row px-5 gap-x-1.5">
        {IMAGES.map((_, i) => (
          <View
            key={i}
            className="flex-1 rounded-full"
            style={{
              height: 3,
              backgroundColor: i === current ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </View>

      {/* tap zones */}
      <View className="absolute inset-0 flex-row" style={{ top: 60, bottom: 220 }}>
        <TouchableOpacity style={{ flex: 1 }} onPress={goPrev} activeOpacity={1} />
        <TouchableOpacity style={{ flex: 1 }} onPress={goNext} activeOpacity={1} />
      </View>

      {/* bottom content */}
      <View className="absolute bottom-0 left-0 right-0 px-6 pb-12">
        <TouchableOpacity
          className="bg-primary rounded-xl py-4 items-center mb-5"
          onPress={() => navigation.navigate('Login')}
          activeOpacity={0.85}
        >
          <Text
            className="text-white text-base"
            style={{ fontFamily: 'Poppins_700Bold' }}
          >
            Entrar
          </Text>
        </TouchableOpacity>

        <View className="flex-row justify-center gap-x-4">
          <TouchableOpacity
            onPress={() => openPDF(require('../assets/pdfs/termodeuso.pdf'))}
          >
            <Text
              className="text-white text-sm underline"
              style={{ fontFamily: 'Poppins_400Regular' }}
            >
              Termo de Uso
            </Text>
          </TouchableOpacity>

          <Text className="text-white text-sm" style={{ fontFamily: 'Poppins_400Regular' }}>
            •
          </Text>

          <TouchableOpacity
            onPress={() =>
              openPDF(require('../assets/pdfs/politicadeprivacidade.pdf'))
            }
          >
            <Text
              className="text-white text-sm underline"
              style={{ fontFamily: 'Poppins_400Regular' }}
            >
              Política de Privacidade
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
