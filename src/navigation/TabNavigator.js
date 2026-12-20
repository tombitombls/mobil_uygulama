// src/navigation/TabNavigator.js
// Alttaki sekmeler: Karakterler ve Takımım.

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { COLORS } from '../constants/theme';
import CharacterListScreen from '../screens/CharacterListScreen';
import MyTeamScreen from '../screens/MyTeamScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,     // Seçili sekmenin yazı rengi
        tabBarInactiveTintColor: COLORS.textMuted, // Seçili olmayanın rengi
      }}
    >
      {/* name: kodda kullandığımız ad, title: kullanıcının gördüğü ad */}
      <Tab.Screen
        name="Characters"
        component={CharacterListScreen}
        options={{
          title: 'Karakterler',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>⚔️</Text>,
        }}
      />
      <Tab.Screen
        name="Team"
        component={MyTeamScreen}
        options={{
          title: 'Takımım',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛡️</Text>,
        }}
      />
    </Tab.Navigator>
  );
}