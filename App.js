// App.js
// GEÇİCİ TEST: DataContext'in veriyi çekip çekmediğini kontrol ediyoruz.
// Navigasyonu kurunca bu dosya tamamen değişecek.

import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { DataProvider, useData } from './src/context/DataContext';
import { COLORS } from './src/constants/theme';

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
  return (
    <View style={styles.center}>
      <Text style={styles.text}>{characters.length} karakter yüklendi ✅</Text>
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