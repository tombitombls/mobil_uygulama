// src/components/CharacterCard.js
// Listede bir karakteri gösteren kart: görsel, ad, rol, zorluk ve "Takımda" işareti.

import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, DIFFICULTY_COLORS, RADIUS, SPACING } from '../constants/theme';

// character: gösterilecek karakter, onPress: karta basılınca çalışır
// inTeam: karakter takımda mı?
export default function CharacterCard({ character, onPress, inTeam = false }) {
  // Zorluğa karşılık gelen rengi bul; tanımsızsa sönük rengi kullan
  const difficultyColor = DIFFICULTY_COLORS[character.difficulty] ?? COLORS.textMuted;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {/* İnternetten gelen görsellerde { uri: ... } yazılır ve boyut vermek şarttır */}
      <Image source={{ uri: character.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.role}>{character.role}</Text>

        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: difficultyColor }]}>
            <Text style={styles.badgeText}>{character.difficulty}</Text>
          </View>

          {/* && : inTeam true ise işareti göster, false ise hiçbir şey çizme */}
          {inTeam && (
            <View style={[styles.badge, styles.teamBadge]}>
              <Text style={styles.teamText}>✓ Takımda</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // Görsel solda, bilgiler sağda
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
  },
  pressed: { opacity: 0.7 },
  image: {
    width: 90,
    height: 90,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.border, // Görsel yüklenene kadar görünen zemin
  },
  info: {
    flex: 1, // Görselden kalan tüm genişliği kapla
    marginLeft: SPACING.md,
    justifyContent: 'center',
  },
  name: { color: COLORS.text, fontSize: 17, fontWeight: 'bold' },
  role: { color: COLORS.textMuted, fontSize: 14, marginTop: 2 },
  badges: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.sm },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  badgeText: { color: COLORS.background, fontSize: 12, fontWeight: 'bold' },
  teamBadge: { borderWidth: 1, borderColor: COLORS.primary },
  teamText: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold' },
});