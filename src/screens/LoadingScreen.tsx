import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../routes';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Loading'>;
}

export function LoadingScreen({ navigation }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('AppTabs');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color="#2D7A4E" />
    </View>
  );
}
