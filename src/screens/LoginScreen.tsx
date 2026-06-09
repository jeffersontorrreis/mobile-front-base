import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  ScrollView,
  ActivityIndicator,
  Animated,
  Keyboard,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { EyeClosed, Eye, ArrowRight } from 'lucide-react-native'

import { useAuth } from '../contexts/auth.context';
import { RootStackParamList } from '../routes';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
}

const BUTTON_BOTTOM_DEFAULT = 80;

export function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const buttonBottom = useRef(new Animated.Value(BUTTON_BOTTOM_DEFAULT)).current;

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      Animated.spring(buttonBottom, {
        toValue: e.endCoordinates.height + 50,
        useNativeDriver: false,
        damping: 18,
        stiffness: 180,
      }).start();
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      Animated.spring(buttonBottom, {
        toValue: BUTTON_BOTTOM_DEFAULT,
        useNativeDriver: false,
        damping: 18,
        stiffness: 180,
      }).start();
    });
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Preencha e-mail e senha.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      navigation.replace('Loading');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F0' }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-16 pb-10">
          {/* logo */}
          <View className="items-center mb-10" />

          <Text
            className="text-dark text-2xl mb-1"
            style={{ fontFamily: 'Poppins_700Bold' }}
          >
            Bem-vindo!
          </Text>
          <Text
            className="text-gray text-sm mb-8"
            style={{ fontFamily: 'Poppins_400Regular' }}
          >
            Acesse sua conta para continuar.
          </Text>

          {/* email */}
          <Text
            className="text-dark text-sm mb-1.5"
            style={{ fontFamily: 'Poppins_600SemiBold' }}
          >
            E-mail
          </Text>
          <TextInput
            className="bg-white border border-gray-light rounded-xl px-4 py-3.5 text-dark mb-4"
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 14 }}
            placeholder="seu@email.com"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          {/* password */}
          <Text
            className="text-dark text-sm mb-1.5"
            style={{ fontFamily: 'Poppins_600SemiBold' }}
          >
            Senha
          </Text>
          <View className="relative mb-2">
            <TextInput
              className="bg-white border border-gray-light rounded-xl px-4 py-3.5 text-dark pr-12"
              style={{ fontFamily: 'Poppins_400Regular', fontSize: 14 }}
              placeholder="••••••••"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={{ position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' }}
              onPress={() => setShowPassword((prev) => !prev)}
              activeOpacity={0.7}
            >
              {showPassword
                ? <Eye size={20} color="#9CA3AF" />
                : <EyeClosed size={20} color="#9CA3AF" />}
            </TouchableOpacity>
          </View>

          {error ? (
            <Text
              className="text-red-500 text-xs mb-4"
              style={{ fontFamily: 'Poppins_400Regular' }}
            >
              {error}
            </Text>
          ) : null}
        </View>
      </ScrollView>

      {/* botão flutuante animado */}
      <Animated.View
        style={{
          position: 'absolute',
          right: 24,
          bottom: buttonBottom,
        }}
      >
        <TouchableOpacity
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: '#2D7A4E',
            alignItems: 'center',
            justifyContent: 'center',
            elevation: 4,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
          }}
          onPress={handleLogin}
          activeOpacity={0.85}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ArrowRight size={26} color="#fff" />
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}
