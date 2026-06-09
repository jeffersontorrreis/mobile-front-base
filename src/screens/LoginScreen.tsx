import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/auth.context';
import { RootStackParamList } from '../routes';

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
}

export function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Preencha e-mail e senha.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      navigation.replace('AppTabs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-cream"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-16 pb-10">
          {/* logo */}
          <View className="items-center mb-10">
              {/**<Image
              source={require('../assets/logo1.png')}
              className="w-20 h-20"
              resizeMode="contain"
            /> */}
          </View>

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
          <TextInput
            className="bg-white border border-gray-light rounded-xl px-4 py-3.5 text-dark mb-2"
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 14 }}
            placeholder="••••••••"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {error ? (
            <Text
              className="text-red-500 text-xs mb-4"
              style={{ fontFamily: 'Poppins_400Regular' }}
            >
              {error}
            </Text>
          ) : (
            <View className="mb-4" />
          )}

          <TouchableOpacity
            className="bg-primary rounded-xl py-4 items-center"
             style={{ borderRadius: 20, }}
            onPress={handleLogin}
            activeOpacity={0.85}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text
                className="text-white text-base"
                style={{ fontFamily: 'Poppins_700Bold' }}
              >
                Entrar
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
