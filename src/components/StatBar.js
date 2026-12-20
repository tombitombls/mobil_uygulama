// src/components/StatBar.js
// Tek bir statı (ör. Güç 60) renkli bar olarak gösterir.

import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// label: stat adı, value: 0-100 arası değer, color: barın rengi
export default function StatBar({ label, value, color }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>

      {/* Gri zemin: barın tamamı (100) */}
      <View style={styles.track}>
        {/* Renkli kısım: değer 60 ise genişlik %60 olur */}
        <View style={[styles.fill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  header: {
    flexDirection: 'row',            // Ad ve sayı yan yana
    justifyContent: 'space-between', // Biri solda, biri sağda
    marginBottom: SPACING.xs,
  },
  label: { color: COLORS.textMuted, fontSize: 14 },
  value: { color: COLORS.text, fontSize: 14, fontWeight: 'bold' },
  track: {
    height: 10,
    backgroundColor: COLORS.border,
    borderRadius: RADIUS.pill,
    overflow: 'hidden', // Renkli kısım yuvarlak köşelerden taşmasın
  },
  fill: { height: '100%', borderRadius: RADIUS.pill },
});