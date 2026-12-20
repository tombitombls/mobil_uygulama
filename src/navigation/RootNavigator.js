// src/navigation/RootNavigator.js
// Ana navigasyon (Stack): Karşılama -> Sekmeler -> Detay

import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';
import CharacterDetailScreen from '../screens/CharacterDetailScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator();

// Hazır koyu temayı alıp (...DarkTheme) renklerini kendi renklerimizle değiştiriyoruz.
// Böylece başlık çubuğu, sekme çubuğu ve ekran zemini tek yerden boyanır.
const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: COLORS.primary,       // Geri butonu rengi
    background: COLORS.background, // Ekran zemini
    card: COLORS.card,             // Başlık ve sekme çubuğu
    text: COLORS.text,
    border: COLORS.border,
  },
};

export default function RootNavigator() {
  return (
    // NavigationContainer: tüm navigasyonu saran zorunlu bileşen, uygulamada bir tane olur
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator>
        {/* İlk yazılan ekran, uygulama açılınca ilk görünen ekrandır */}
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />

        {/* Sekmelerin kendi başlığı var, çift başlık olmasın diye burada gizliyoruz */}
        <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />

        <Stack.Screen
          name="Detail"
          component={CharacterDetailScreen}
          options={{ title: 'Karakter Detayı', headerBackTitle: 'Geri' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}