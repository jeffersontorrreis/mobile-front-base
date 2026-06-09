import React, { useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { HomeScreen } from '../screens/home/HomeScreen';
import { CardScreen } from '../screens/home/CardScreen';
import { LoanScreen } from '../screens/home/LoanScreen';
import { ShopScreen } from '../screens/home/ShopScreen';
import { MenuModal } from '../components/MenuModal';

const Tab = createBottomTabNavigator();

const TAB_ITEMS = [
  { name: 'Home', label: 'Início', icon: 'home' },
  { name: 'Card', label: 'Cartão', icon: 'credit-card' },
  { name: 'Loan', label: 'Crédito', icon: 'trending-up' },
  { name: 'Shop', label: 'Loja', icon: 'shopping-bag' },
];

function CustomTabBar({ state, navigation }: any) {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <>
      <MenuModal visible={menuVisible} onClose={() => setMenuVisible(false)} />

      <View
        style={{
          flexDirection: 'row',
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#F3F4F6',
          paddingBottom: 20,
          paddingTop: 10,
          paddingHorizontal: 4,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
        }}
      >
        {TAB_ITEMS.map((tab, index) => {
          const isFocused = state.index === index;
          return (
            <TouchableOpacity
              key={tab.name}
              style={{ flex: 1, alignItems: 'center', gap: 3 }}
              onPress={() => navigation.navigate(tab.name)}
              activeOpacity={0.7}
            >
              <Feather
                name={tab.icon as any}
                size={22}
                color={isFocused ? '#2D7A4E' : '#9CA3AF'}
              />
              <Text
                style={{
                  fontFamily: 'Poppins_400Regular',
                  fontSize: 10,
                  color: isFocused ? '#2D7A4E' : '#9CA3AF',
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* menu button */}
        <TouchableOpacity
          style={{ flex: 1, alignItems: 'center', gap: 3 }}
          onPress={() => setMenuVisible(true)}
          activeOpacity={0.7}
        >
          <Feather name="menu" size={22} color="#9CA3AF" />
          <Text
            style={{
              fontFamily: 'Poppins_400Regular',
              fontSize: 10,
              color: '#9CA3AF',
            }}
          >
            Menu
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

export function AppTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Card" component={CardScreen} />
      <Tab.Screen name="Loan" component={LoanScreen} />
      <Tab.Screen name="Shop" component={ShopScreen} />
    </Tab.Navigator>
  );
}
