// src/screens/MyTeamScreen.js
// GEÇİCİ: 9. commit'te takım listesi, "Çıkar" butonları ve takım puanı gelecek.

import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';

export default function MyTeamScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Takımın henüz boş</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: COLORS.textMuted, fontSize: 16 },
});