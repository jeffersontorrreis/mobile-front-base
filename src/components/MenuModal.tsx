import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Animated,
  PanResponder,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../contexts/auth.context';

const { height } = Dimensions.get('window');
const PANEL_HEIGHT = height * 0.82;
const DISMISS_THRESHOLD = 100;

const MENU_ITEMS: Array<{ icon: string; label: string; color?: string }> = [
  { icon: 'user', label: 'Minha conta' },
  { icon: 'map-pin', label: 'Minha propriedade' },
  { icon: 'bar-chart-2', label: 'Relatórios' },
  { icon: 'file-text', label: 'Documentos' },
  { icon: 'settings', label: 'Configurações' },
  { icon: 'help-circle', label: 'Ajuda' },
  { icon: 'shield', label: 'Segurança' },
  { icon: 'log-out', label: 'Sair', color: '#DC2626' },
];

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function MenuModal({ visible, onClose }: Props) {
  const { signOut } = useAuth();
  const translateY = useRef(new Animated.Value(PANEL_HEIGHT)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 20,
        stiffness: 200,
      }).start();
    }
  }, [visible]);

  const closePanel = () => {
    Animated.timing(translateY, {
      toValue: PANEL_HEIGHT,
      duration: 260,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, gs) => gs.dy > 5,
    onPanResponderMove: (_, gs) => {
      if (gs.dy > 0) {
        translateY.setValue(gs.dy);
      }
    },
    onPanResponderRelease: (_, gs) => {
      if (gs.dy > DISMISS_THRESHOLD || gs.vy > 0.8) {
        closePanel();
      } else {
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          damping: 20,
          stiffness: 200,
        }).start();
      }
    },
  });

  const handleItem = (label: string) => {
    if (label === 'Sair') {
      closePanel();
      setTimeout(() => signOut(), 300);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={closePanel}
      statusBarTranslucent
    >
      {/* backdrop */}
      <TouchableOpacity
        style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' }}
        activeOpacity={1}
        onPress={closePanel}
      />

      {/* panel */}
      <Animated.View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: PANEL_HEIGHT,
          backgroundColor: '#fff',
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          transform: [{ translateY }],
        }}
      >
        {/* drag handle area */}
        <View
          className="items-center pt-3 pb-2"
          {...panResponder.panHandlers}
        >
          <View className="w-10 h-1 rounded-full bg-gray-light" />
        </View>

        {/* header */}
        <View className="flex-row items-center justify-between px-5 py-3">
          <Text className="text-dark text-lg" style={{ fontFamily: 'Poppins_700Bold' }}>
            Menu
          </Text>
          <TouchableOpacity
            className="w-9 h-9 rounded-full bg-gray-light items-center justify-center"
            onPress={closePanel}
          >
            <Feather name="x" size={18} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View className="px-5 pt-2 pb-10">
            {MENU_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={item.label}
                className="flex-row items-center py-4"
                style={
                  index < MENU_ITEMS.length - 1
                    ? { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }
                    : {}
                }
                onPress={() => handleItem(item.label)}
                activeOpacity={0.7}
              >
                <View
                  className="w-10 h-10 rounded-full items-center justify-center mr-4"
                  style={{ backgroundColor: item.color ? '#FEE2E2' : '#DCFCE7' }}
                >
                  <Feather
                    name={item.icon as any}
                    size={20}
                    color={item.color ?? '#2D7A4E'}
                  />
                </View>
                <Text
                  style={{
                    fontFamily: 'Poppins_600SemiBold',
                    fontSize: 15,
                    color: item.color ?? '#1A1A1A',
                  }}
                >
                  {item.label}
                </Text>
                {!item.color && (
                  <Feather
                    name="chevron-right"
                    size={18}
                    color="#9CA3AF"
                    style={{ marginLeft: 'auto' }}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}
