// src/components/AppButton.js
// Uygulamanın her yerinde kullanılan ortak buton.

import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// title: buton yazısı, onPress: basılınca çalışacak fonksiyon
// variant: 'primary' (sarı) veya 'danger' (kırmızı), disabled: buton pasif mi?
export default function AppButton({ title, onPress, variant = 'primary', disabled = false }) {
  const isDanger = variant === 'danger';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled} // true ise basmak hiçbir şey yapmaz
      style={({ pressed }) => [
        styles.button,
        isDanger && styles.danger,     // danger ise kırmızı yap
        disabled && styles.disabled,   // pasifse gri yap (sonda olduğu için öncekileri ezer)
        pressed && styles.pressed,     // parmak üstündeyken hafif saydam
      ]}
    >
      <Text style={[styles.title, (isDanger || disabled) && styles.lightTitle]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    alignItems: 'center', // Yazıyı yatayda ortala
  },
  danger: { backgroundColor: COLORS.danger },
  disabled: { backgroundColor: COLORS.disabled },
  pressed: { opacity: 0.7 },
  title: { color: COLORS.background, fontSize: 16, fontWeight: 'bold' },
  lightTitle: { color: COLORS.text }, // Kırmızı ve gri üstünde beyaz yazı
});