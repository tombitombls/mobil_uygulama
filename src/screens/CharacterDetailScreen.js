// src/screens/CharacterDetailScreen.js
// Seçilen karakterin görseli, açıklaması, stat barları ve "Takıma Ekle / Çıkar" butonu.

import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import StatBar from '../components/StatBar';
import { STATS, TEAM_CAPACITY } from '../constants/config';
import { COLORS, DIFFICULTY_COLORS, RADIUS, SPACING, STAT_COLORS } from '../constants/theme';
import { useData } from '../context/DataContext';
import { useTeam } from '../context/TeamContext';

export default function CharacterDetailScreen({ route }) {
  const { id } = route.params; // Liste ekranından gelen tek bilgi: id
  const { getCharacterById } = useData();
  const { isInTeam, isFull, addToTeam, removeFromTeam } = useTeam();

  const character = getCharacterById(id); // Daha önce çekilen veriden bul, yeni istek yok

  // Karakter bulunamazsa uygulama çökmesin
  if (!character) {
    return (
      <View style={styles.center}>
        <Text style={styles.role}>Karakter bulunamadı</Text>
      </View>
    );
  }

  const inTeam = isInTeam(id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: character.image }} style={styles.image} />

      <View style={styles.header}>
        <View style={styles.titleBox}>
          <Text style={styles.name}>{character.name}</Text>
          <Text style={styles.role}>{character.role}</Text>
        </View>
        <View
          style={[styles.badge, { backgroundColor: DIFFICULTY_COLORS[character.difficulty] }]}
        >
          <Text style={styles.badgeText}>{character.difficulty}</Text>
        </View>
      </View>

      <Text style={styles.description}>{character.description}</Text>

      {/* STATS listesindeki her stat için bir bar çizilir */}
      <View style={styles.stats}>
        {STATS.map((stat) => (
          <StatBar
            key={stat.key}
            label={stat.label}
            value={character.stats[stat.key]} // ör. character.stats['power']
            color={STAT_COLORS[stat.key]}
          />
        ))}
      </View>

      {/* Takımdaysa "Çıkar", değilse "Ekle". Takım doluysa Ekle butonu pasif olur */}
      {inTeam ? (
        <AppButton title="Takımdan Çıkar" variant="danger" onPress={() => removeFromTeam(id)} />
      ) : (
        <AppButton
          title={isFull ? `Takım Dolu (${TEAM_CAPACITY}/${TEAM_CAPACITY})` : 'Takıma Ekle'}
          disabled={isFull}
          onPress={() => addToTeam(id)}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: SPACING.md, paddingBottom: 48 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: {
    width: '100%',
    height: 260,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card, // Görsel yüklenene kadar görünen zemin
  },
  header: {
    flexDirection: 'row', // Ad solda, zorluk etiketi sağda
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  titleBox: { flex: 1 }, // Etiketten kalan genişliği kapla, uzun adlar alt satıra geçsin
  name: { color: COLORS.text, fontSize: 24, fontWeight: 'bold' },
  role: { color: COLORS.textMuted, fontSize: 16, marginTop: 2 },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    marginLeft: SPACING.sm,
  },
  badgeText: { color: COLORS.background, fontSize: 13, fontWeight: 'bold' },
  description: {
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 22, // Satır aralığı
    marginTop: SPACING.md,
  },
  stats: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    paddingBottom: 0, // Son barın kendi alt boşluğu zaten var
    marginVertical: SPACING.lg,
  },
});