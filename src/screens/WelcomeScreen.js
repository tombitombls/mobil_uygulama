// src/screens/WelcomeScreen.js
// Uygulamanın ilk ekranı: arka plan, logo ve "Takımını Kur" butonu.

import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import { COLORS, SPACING } from '../constants/theme';

// navigation: React Navigation'ın her ekrana otomatik verdiği prop, sayfa değiştirmeye yarar
export default function WelcomeScreen({ navigation }) {
  return (
    // LinearGradient: yukarıdan aşağıya renk geçişli arka plan
    <LinearGradient colors={['#3B2A6B', COLORS.background]} style={styles.container}>
      <View style={styles.center}>
        <View style={styles.logo}>
          <Text style={styles.logoIcon}>🛡️</Text>
        </View>
        <Text style={styles.title}>Kahraman{'\n'}Takım Kurucu</Text>
        <Text style={styles.subtitle}>Kahramanlarını seç, en güçlü takımı kur!</Text>
      </View>

      {/* replace: Karşılama ekranını Main ile değiştirir, geri kaydırınca buraya dönülmez */}
      <AppButton title="Takımını Kur" onPress={() => navigation.replace('Main')} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingBottom: 60, // Buton ekranın en altına yapışmasın
  },
  center: {
    flex: 1, // Butondan kalan tüm alanı kapla, böylece buton altta kalır
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 130,
    height: 130,
    borderRadius: 65, // Genişliğin yarısı = tam daire
    borderWidth: 3,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  logoIcon: { fontSize: 60 },
  title: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 16,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
});