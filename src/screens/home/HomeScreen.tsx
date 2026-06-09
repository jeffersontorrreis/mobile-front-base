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
import {
  CheckCircle,
  Archive,
  DoorOpen,
  Package,
  Truck,
  Shield,
  Syringe,
  ClipboardList,
  Users,
  Bell,
  ChevronRight,
} from 'lucide-react-native';
import { useAuth } from '../../contexts/auth.context';

const QUICK_ACTIONS = [
  { icon: CheckCircle, label: 'Checklist' },
  { icon: Archive,     label: 'Inventário' },
  { icon: DoorOpen,    label: 'Portaria' },
];

const MODULES = [
  { icon: CheckCircle,   label: 'Checklist' },
  { icon: Package,       label: 'Estoque' },
  { icon: Archive,       label: 'Inventário' },
  { icon: Truck,         label: 'Logística' },
  { icon: Shield,        label: 'Distribuir EPI' },
  { icon: Syringe,       label: 'Controle de Vacinas' },
  { icon: ClipboardList, label: 'Controle de ASO' },
];

const ACTIVITIES = [
  { id: '2', title: 'Inventário RH',       date: '07 Jun', icon: Users },
  { id: '3', title: 'Checklist Logística', date: '06 Jun', icon: CheckCircle },
];

const NEWS = [
  {
    id: '1',
    image: require('../../assets/photo1.jpg'),
    title: 'Safra 2025 bate recorde no cerrado',
    subtitle: 'Produtores registram alta de 12% na produtividade',
  },
  {
    id: '2',
    image: require('../../assets/photo2.jpg'),
    title: 'Crédito rural ampliado para pequenos produtores',
    subtitle: 'Novas linhas de financiamento disponíveis',
  },
  {
    id: '3',
    image: require('../../assets/photo3.jpg'),
    title: 'Tecnologia no campo: drones aumentam eficiência',
    subtitle: 'Uso de drones reduz custos em até 30%',
  },
  {
    id: '4',
    image: require('../../assets/photo4.jpg'),
    title: 'Sustentabilidade e produção: o novo agro',
    subtitle: 'Práticas sustentáveis ganham espaço no setor',
  },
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
              <Text className="text-white/70 text-sm" style={{ fontFamily: 'Poppins_400Regular' }}>
                Olá,
              </Text>
              <Text className="text-white text-base" style={{ fontFamily: 'Poppins_600SemiBold' }}>
                {firstName}
              </Text>
            </View>
          </View>
          <TouchableOpacity className="w-10 h-10 items-center justify-center">
            <Bell size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>

        {/* Últimos acessos — FlatList horizontal */}
        <View className="mt-4 mb-5">
          <Text className="text-dark text-base mb-3 px-5" style={{ fontFamily: 'Poppins_600SemiBold' }}>
            Últimos acessos
          </Text>
          <FlatList
            data={QUICK_ACTIONS}
            keyExtractor={(item) => item.label}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
            renderItem={({ item }) => {
              const Icon = item.icon;
              return (
                <TouchableOpacity className="items-center gap-y-1.5">
                  <View
                    className="w-14 h-14 rounded-full bg-white items-center justify-center"
                    style={{ elevation: 2 }}
                  >
                    <Icon size={22} color="#2D7A4E" />
                  </View>
                  <Text className="text-gray text-xs" style={{ fontFamily: 'Poppins_400Regular' }}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* Todos os módulos — grid normal */}
        <View className="px-5 mb-5">
          <Text className="text-dark text-base mb-3" style={{ fontFamily: 'Poppins_600SemiBold' }}>
            Todos os módulos
          </Text>
          <View className="flex-row flex-wrap gap-y-4">
            {MODULES.map((item) => {
              const Icon = item.icon;
              return (
                <TouchableOpacity
                  key={item.label}
                  className="items-center gap-y-1.5"
                  style={{ width: '25%' }}
                >
                  <View
                    className="w-14 h-14 rounded-full bg-white items-center justify-center"
                    style={{ elevation: 2 }}
                  >
                    <Icon size={22} color="#2D7A4E" />
                  </View>
                  <Text className="text-gray text-xs text-center" style={{ fontFamily: 'Poppins_400Regular' }}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Atividades recentes — lista normal */}
        <View className="px-5 mb-5">
          <Text className="text-dark text-base mb-3" style={{ fontFamily: 'Poppins_600SemiBold' }}>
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
                    className="w-9 h-9 rounded-full bg-white items-center justify-center"
                    style={{ elevation: 2 }}
                  >
                    {(() => { const Icon = item.icon; return <Icon size={16} color="#2D7A4E" />; })()}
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
                <ChevronRight size={16} color="#9CA3AF" />
              </View>
            ))}
          </View>
        </View>

        {/* Últimas notícias — FlatList horizontal */}
        <View className="mb-5">
          <Text className="text-dark text-base mb-3 px-5" style={{ fontFamily: 'Poppins_600SemiBold' }}>
            Últimas notícias
          </Text>
          <FlatList
            data={NEWS}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{ width: 240, borderRadius: 16, overflow: 'hidden', backgroundColor: '#fff', elevation: 2 }}
                activeOpacity={0.9}
              >
                <Image
                  source={item.image}
                  style={{ width: '100%', height: 130 }}
                  resizeMode="cover"
                />
                <View style={{ padding: 12 }}>
                  <Text
                    style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 13, color: '#1a1a1a' }}
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: '#6B7280', marginTop: 4 }}
                    numberOfLines={1}
                  >
                    {item.subtitle}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

      </ScrollView>
    </View>
  );
}
