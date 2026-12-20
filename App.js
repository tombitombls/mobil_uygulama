// App.js
// GEÇİCİ TEST: DataContext'in veriyi çekip çekmediğini kontrol ediyoruz.
// Navigasyonu kurunca bu dosya tamamen değişecek.

import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { DataProvider, useData } from './src/context/DataContext';
import { COLORS } from './src/constants/theme';
import AppButton from './src/components/AppButton';
import CharacterCard from './src/components/CharacterCard';
import StatBar from './src/components/StatBar';
import { STATS } from './src/constants/config';
import { STAT_COLORS } from './src/constants/theme';

// Veriyi okuyan küçük bir test ekranı
function TestScreen() {
  // useData() ile Context'teki değerleri alıyoruz
  const { characters, loading, error } = useData();

  // 1. durum: Veri henüz gelmedi -> Yükleniyor göstergesi
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.text}>Yükleniyor...</Text>
      </View>
    );
  }

  // 2. durum: Hata oluştu -> Hata mesajı
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={[styles.text, { color: COLORS.danger }]}>Hata: {error}</Text>
      </View>
    );
  }

  // 3. durum: Veri geldi -> Kaç karakter yüklendiğini göster
    // 3. durum: Bileşenleri ilk karakterle dene
  const first = characters[0];
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background, padding: 20, paddingTop: 80 }}>
      <CharacterCard character={first} inTeam />
      {/* map: STATS'taki her stat için bir StatBar üretir */}
      {STATS.map((s) => (
        <StatBar key={s.key} label={s.label} value={first.stats[s.key]} color={STAT_COLORS[s.key]} />
      ))}
      <AppButton title="Takıma Ekle" onPress={() => console.log('Basıldı')} />
    </View>
  );
}

export default function App() {
  return (
    // DataProvider en dışta: içindeki her şey veriye erişebilir
    <DataProvider>
      <TestScreen />
      <StatusBar style="light" />
    </DataProvider>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,                          // Tüm ekranı kapla
    justifyContent: 'center',         // Dikeyde ortala
    alignItems: 'center',             // Yatayda ortala
    backgroundColor: COLORS.background,
  },
  text: {
    color: COLORS.text,
    fontSize: 18,
    marginTop: 12,
  },
});