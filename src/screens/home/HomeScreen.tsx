import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../../contexts/auth.context';

const QUICK_ACTIONS = [
  { icon: 'arrow-up-circle', label: 'Transferir' },
  { icon: 'arrow-down-circle', label: 'Receber' },
  { icon: 'file-text', label: 'Extrato' },
  { icon: 'credit-card', label: 'Pagar' },
  { icon: 'dollar-sign', label: 'Pix' },
];

const CARDS = [
  {
    id: '1',
    title: 'Saldo disponível',
    value: 'R$ 12.480,50',
    sub: 'Conta Agropolma',
    color: '#2D7A4E',
    textColor: '#fff',
  },
  {
    id: '2',
    title: 'Crédito Rural',
    value: 'R$ 50.000,00',
    sub: 'Limite disponível',
    color: '#1E5C3A',
    textColor: '#fff',
  },
  {
    id: '3',
    title: 'Investimentos',
    value: 'R$ 8.230,00',
    sub: 'Rendimento mensal',
    color: '#4CAF7A',
    textColor: '#fff',
  },
];

const ACTIVITIES = [
  { id: '1', title: 'Venda de insumos', value: '+R$ 3.200,00', date: '08 Jun', positive: true },
  { id: '2', title: 'Pagamento fornecedor', value: '-R$ 1.500,00', date: '07 Jun', positive: false },
  { id: '3', title: 'Transferência recebida', value: '+R$ 800,00', date: '06 Jun', positive: true },
  { id: '4', title: 'Taxa de serviço', value: '-R$ 45,00', date: '05 Jun', positive: false },
];

export function HomeScreen() {
  const { user } = useAuth();
  const firstName = user?.email?.split('@')[0] ?? 'Usuário';

  return (
    <View className="flex-1 bg-off-white">
      {/* header */}
      <View className="bg-primary px-5 pt-14 pb-6">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center gap-x-3">
            <View className="w-10 h-10 rounded-full bg-primary-light items-center justify-center">
              <Text className="text-white text-base" style={{ fontFamily: 'Poppins_700Bold' }}>
                {firstName[0].toUpperCase()}
              </Text>
            </View>
            <View>
              <Text className="text-white/70 text-xs" style={{ fontFamily: 'Poppins_400Regular' }}>
                Olá,
              </Text>
              <Text className="text-white text-sm" style={{ fontFamily: 'Poppins_600SemiBold' }}>
                {firstName}
              </Text>
            </View>
          </View>
          <TouchableOpacity className="w-10 h-10 items-center justify-center">
            <Feather name="bell" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* cards row */}
        <FlatList
          data={CARDS}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 16, gap: 12 }}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: item.color,
                borderRadius: 16,
                padding: 20,
                width: 220,
              }}
            >
              <Text
                style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontFamily: 'Poppins_400Regular' }}
              >
                {item.title}
              </Text>
              <Text
                style={{ color: item.textColor, fontSize: 22, fontFamily: 'Poppins_700Bold', marginTop: 4 }}
              >
                {item.value}
              </Text>
              <Text
                style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, fontFamily: 'Poppins_400Regular', marginTop: 2 }}
              >
                {item.sub}
              </Text>
            </View>
          )}
        />

        {/* quick actions */}
        <View className="px-5 mb-5">
          <Text className="text-dark text-sm mb-3" style={{ fontFamily: 'Poppins_600SemiBold' }}>
            Ações rápidas
          </Text>
          <View className="flex-row justify-between">
            {QUICK_ACTIONS.map((action) => (
              <TouchableOpacity key={action.label} className="items-center gap-y-1.5">
                <View className="w-12 h-12 rounded-full bg-white items-center justify-center shadow-sm"
                  style={{ elevation: 2 }}>
                  <Feather name={action.icon as any} size={20} color="#2D7A4E" />
                </View>
                <Text className="text-gray text-xs" style={{ fontFamily: 'Poppins_400Regular' }}>
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* recent activity */}
        <View className="px-5 mb-6">
          <Text className="text-dark text-sm mb-3" style={{ fontFamily: 'Poppins_600SemiBold' }}>
            Atividades recentes
          </Text>
          <View className="bg-white rounded-2xl overflow-hidden" style={{ elevation: 1 }}>
            {ACTIVITIES.map((item, index) => (
              <View
                key={item.id}
                className="flex-row items-center justify-between px-4 py-3.5"
                style={index < ACTIVITIES.length - 1 ? { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' } : {}}
              >
                <View className="flex-row items-center gap-x-3">
                  <View
                    className="w-9 h-9 rounded-full items-center justify-center"
                    style={{ backgroundColor: item.positive ? '#DCFCE7' : '#FEE2E2' }}
                  >
                    <Feather
                      name={item.positive ? 'arrow-down-left' : 'arrow-up-right'}
                      size={16}
                      color={item.positive ? '#16A34A' : '#DC2626'}
                    />
                  </View>
                  <View>
                    <Text className="text-dark text-sm" style={{ fontFamily: 'Poppins_600SemiBold' }}>
                      {item.title}
                    </Text>
                    <Text className="text-gray text-xs" style={{ fontFamily: 'Poppins_400Regular' }}>
                      {item.date}
                    </Text>
                  </View>
                </View>
                <Text
                  style={{
                    fontFamily: 'Poppins_600SemiBold',
                    fontSize: 13,
                    color: item.positive ? '#16A34A' : '#DC2626',
                  }}
                >
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* agro image banner */}
        <View className="mx-5 mb-8 rounded-2xl overflow-hidden" style={{ height: 160 }}>
          <Image
            source={require('../../assets/photo2.jpg')}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
          <View
            className="absolute inset-0 px-4 justify-end pb-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.35)' }}
          >
            <Text className="text-white text-sm" style={{ fontFamily: 'Poppins_700Bold' }}>
              Agropolma
            </Text>
            <Text className="text-white/80 text-xs" style={{ fontFamily: 'Poppins_400Regular' }}>
              Cultivando o futuro com sustentabilidade
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
