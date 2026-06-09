import React from 'react';
import { View, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';

export function LoanScreen() {
  return (
    <View className="flex-1 bg-off-white items-center justify-center">
      <Feather name="trending-up" size={48} color="#2D7A4E" />
      <Text className="text-dark text-lg mt-4" style={{ fontFamily: 'Poppins_600SemiBold' }}>
        Crédito Rural
      </Text>
      <Text className="text-gray text-sm mt-1" style={{ fontFamily: 'Poppins_400Regular' }}>
        Em breve
      </Text>
    </View>
  );
}
